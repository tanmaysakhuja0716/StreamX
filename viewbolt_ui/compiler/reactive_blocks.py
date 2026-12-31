"""Experimental compiler pass. Emit independent functions without running them.

Each graph node becomes a function. Computations return their result. Widgets
and outputs take a UI adapter as their first argument. Remaining arguments
are current values of the node's parents in Step.reads order. A future runtime
must supply scoped adapters, persist results, and handle failed updates.
"""
import argparse
import ast
from dataclasses import dataclass
from pathlib import Path
import sys
from typing import Tuple

from .reactive_analysis import Step, analyze_program
from .reactive_graph import DependencyGraph


@dataclass(frozen=True)
class Block:
    id: int
    step: Step
    source: str

    @property
    def name(self):
        return f"_sx_block_{self.id}"

    @property
    def needs_ui(self):
        return self.step.kind in ("widget", "output")


@dataclass(frozen=True)
class BlockProgram:
    graph: DependencyGraph
    blocks: Tuple[Block, ...]

    @property
    def fallback_reason(self):
        return self.graph.analysis.fallback_reason

    def affected(self, *changed):
        """Widget values must already have been updated by the caller."""
        return tuple(self.blocks[i] for i in self.graph.affected_ids(*changed))

    def emit_python(self):
        if self.fallback_reason:
            raise ValueError(self.fallback_reason)
        return "\n\n".join(block.source for block in self.blocks)


def _make_block(index, step, stmt, ui_alias, helpers):
    # Nested definitions keep helper names local to this independent block.
    params = list(step.reads)
    if ui_alias is not None:
        params.insert(0, ui_alias)
    fn = ast.parse(f"def _sx_block_{index}():\n    pass").body[0]
    fn.args.args = [ast.arg(arg=name) for name in params]
    # Output branches may emit zero, one, or several calls into a single slot.
    body = stmt if isinstance(stmt, ast.If) else ast.Return(value=stmt.value)
    fn.body = [*helpers, body]
    return Block(index, step, ast.unparse(ast.fix_missing_locations(fn)))


def build_blocks(source, filename="<viewbolt>", session_inputs=None, *, allow_captures=False):
    analysis, statements = analyze_program(source, filename, session_inputs,
                                           allow_captures=allow_captures)
    return assemble(analysis, statements)


def assemble(analysis, statements):
    """Emit checked steps without reparsing a synthetic calculation."""
    if len(analysis.steps) != len(statements):
        raise ValueError("Inconsistent block layout")
    graph = DependencyGraph(analysis)
    blocks = tuple(
        _make_block(i, step, *statements[i])
        for i, step in enumerate(analysis.steps)
    )
    return BlockProgram(graph, blocks)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("app", help="Python source file or - for stdin")
    parser.add_argument("--changed", nargs="+", metavar="NAME",
                        help="Show only the blocks affected by these widget variables")
    args = parser.parse_args()
    source = sys.stdin.read() if args.app == "-" else Path(args.app).read_text(encoding="utf-8-sig")
    program = build_blocks(source, args.app)
    if program.fallback_reason:
        print("FULL RERUN recommended |", program.fallback_reason)
        return
    try:
        blocks = program.affected(*args.changed) if args.changed else program.blocks
    except ValueError as error:
        parser.error(str(error))
    if not blocks:
        print("# No matching blocks")
    for block in blocks:
        step = block.step
        print(f"# L{step.line} {step.kind} {step.target or ''}".rstrip())
        print(block.source)
        print()


if __name__ == "__main__":
    main()

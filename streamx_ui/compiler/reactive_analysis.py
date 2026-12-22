"""Experimental StreamX dependency analysis. No app code is run or rewritten.

Analyze original source before compiler transformations. Only checked
scalar operations with static widget arguments are candidates. The report is
diagnostic, not permission to skip runtime error handling or widget cleanup.
"""
import argparse
import ast
from dataclasses import dataclass
from pathlib import Path
import sys
from typing import Optional, Tuple

from .reactive_session import SessionReads
from .reactive_flow import (
    Unsupported as _Unsupported, branch_assignment, helper_closure,
    reads as _reads, validate_helper,
)


_WIDGETS = {"slider", "number_input", "text_input", "checkbox", "pagination"}
_OUTPUTS = {"write", "text", "title", "header", "subheader", "caption"}


@dataclass(frozen=True)
class Step:
    line: int
    kind: str
    target: Optional[str]
    reads: Tuple[str, ...]
    parents: Tuple[int, ...]  # indexes into Analysis.steps, not source lines


@dataclass(frozen=True)
class Analysis:
    steps: Tuple[Step, ...] = ()
    fallback_reason: Optional[str] = None

    @property
    def inputs(self):
        return tuple(s.target for s in self.steps if s.kind == "widget")

    def affected(self, *changed):
        """Return downstream steps in source order, excluding input widgets."""
        if self.fallback_reason:
            raise ValueError(self.fallback_reason)
        unknown = set(changed).difference(self.inputs)
        if unknown:
            raise ValueError("Unknown widget variables: " + ", ".join(sorted(unknown)))
        dirty = set()
        result = []
        for index, step in enumerate(self.steps):
            if step.kind == "widget" and step.target in changed:
                dirty.add(index)
            elif dirty.intersection(step.parents):
                dirty.add(index)
                result.append(step)
        return tuple(result)


def _method(node, modules):
    if isinstance(node, ast.Call) and isinstance(node.func, ast.Attribute):
        owner = node.func.value
        if isinstance(owner, ast.Name) and owner.id in modules:
            return node.func.attr
    return None


def _widget_id(call, method):
    options = {kw.arg: kw.value for kw in call.keywords}
    if method == "pagination":
        allowed = {"key", "num_pages", "default", "max_visible_pages", "width", "disabled"}
        if (set(options) - allowed or len(call.args) > 1
                or any(not isinstance(arg, ast.Constant) for arg in [*call.args, *options.values()])):
            raise _Unsupported("pagination requires static options")
        pages = call.args[0] if call.args else options.get("num_pages")
        if pages is None or type(pages.value) is not int or pages.value < 1:
            raise _Unsupported("pagination requires a positive page count")
        key = options.get("key")
        if key is None:
            return (method, pages.value)
        if type(key.value) not in (str, int):
            raise _Unsupported("pagination needs a fixed key")
        return ("key", str(key.value))
    if set(options) - {"label", "key", "min_value", "max_value", "value", "step", "placeholder"}:
        raise _Unsupported("dynamic arguments or unsupported widget option")
    for arg in [*call.args, *options.values()]:
        if _reads(arg):
            raise _Unsupported("widget arguments depend on other variables")
    key = options.get("key")
    if key is not None:
        if not isinstance(key, ast.Constant) or type(key.value) not in (str, int):
            raise _Unsupported("widget key must be a literal string or integer")
        return ("key", str(key.value))
    label = call.args[0] if call.args else options.get("label")
    if not isinstance(label, ast.Constant) or not isinstance(label.value, str):
        raise _Unsupported("widget needs a fixed label or key")
    return (method, label.value)


def _conditional_output(stmt, modules, helpers):
    names, aliases = set(), set()

    def visit(item):
        if isinstance(item, ast.If):
            names.update(_reads(item.test, helpers))
            for child in item.body + item.orelse:
                visit(child)
        elif isinstance(item, ast.Pass):
            return
        elif (isinstance(item, ast.Expr) and _method(item.value, modules) in _OUTPUTS
              and not item.value.keywords):
            aliases.add(item.value.func.value.id)
            for arg in item.value.args:
                names.update(_reads(arg, helpers))
        else:
            raise _Unsupported("unsupported actions or partial assignment")

    try:
        visit(stmt)
    except _Unsupported as error:
        raise _Unsupported("If: " + str(error)) from None
    if len(aliases) != 1:
        raise _Unsupported("If needs a single output adapter")
    return names, aliases.pop()


def analyze_program(source, filename="<streamx>", session_inputs=None):
    """Keep syntax errors visible. Unsupported code invalidates the whole plan."""
    tree = ast.parse(source, filename=filename)
    modules, widgets, definitions, steps = set(), set(), {}, []
    session = SessionReads(modules)
    session.bindings.update(session_inputs or {})
    helpers, blocks = {}, []
    reserved = {"range", "__pragma__"}
    try:
        for index, stmt in enumerate(tree.body):
            if (index == 0 and isinstance(stmt, ast.Expr)
                    and isinstance(stmt.value, ast.Constant)
                    and isinstance(stmt.value.value, str)):
                continue
            if isinstance(stmt, ast.Import):
                for item in stmt.names:
                    if item.name not in {"streamx", "streamlit"}:
                        raise _Unsupported("untracked import " + item.name)
                    alias = item.asname or item.name
                    if alias in definitions or alias in modules or alias in helpers or alias in reserved:
                        raise _Unsupported("redefined import " + alias)
                    modules.add(alias)
                continue
            if isinstance(stmt, ast.FunctionDef):
                if (stmt.name in definitions or stmt.name in modules
                        or stmt.name in helpers or stmt.name in reserved):
                    raise _Unsupported("invalid helper name " + stmt.name)
                validate_helper(stmt, helpers)
                helpers[stmt.name] = stmt
                continue
            stmt = branch_assignment(session.visit(stmt))
            target = None
            ui_alias = None
            if (isinstance(stmt, ast.Assign) and len(stmt.targets) == 1
                    and isinstance(stmt.targets[0], ast.Name)):
                target = stmt.targets[0].id
                if target in modules or target in definitions or target in helpers or target in reserved:
                    raise _Unsupported("reassignment of " + target)
                method = _method(stmt.value, modules)
                if method in _WIDGETS:
                    ui_alias = stmt.value.func.value.id
                    identity = _widget_id(stmt.value, method)
                    if identity in widgets:
                        raise _Unsupported("duplicate widget identity")
                    widgets.add(identity)
                    session.register(stmt.value, target)
                    kind, names = "widget", set()
                else:
                    kind, names = "compute", _reads(stmt.value, helpers)
            elif isinstance(stmt, ast.If):
                kind = "output"
                names, ui_alias = _conditional_output(stmt, modules, helpers)
            elif isinstance(stmt, ast.Expr) and _method(stmt.value, modules) in _OUTPUTS:
                if stmt.value.keywords:
                    raise _Unsupported("unsupported output options")
                kind, names = "output", set()
                ui_alias = stmt.value.func.value.id
                for arg in stmt.value.args:
                    names.update(_reads(arg, helpers))
            else:
                raise _Unsupported("untracked statement " + type(stmt).__name__)
            missing = names.difference(definitions)
            if missing:
                raise _Unsupported("unresolved names " + ", ".join(sorted(missing)))
            reads = tuple(sorted(names))
            parents = tuple(definitions[name] for name in reads)
            if target is not None:
                definitions[target] = len(steps)
            steps.append(Step(stmt.lineno, kind, target, reads, parents))
            blocks.append((stmt, ui_alias, helper_closure(stmt, helpers)))
    except _Unsupported as error:
        return Analysis(fallback_reason=f"line {stmt.lineno}: {error}"), ()
    return Analysis(tuple(steps)), tuple(blocks)


def analyze(source, filename="<streamx>"):
    return analyze_program(source, filename)[0]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("app", help="Python source path or - for stdin")
    args = parser.parse_args()
    source = sys.stdin.read() if args.app == "-" else Path(args.app).read_text(encoding="utf-8-sig")
    plan = analyze(source, args.app)
    if plan.fallback_reason:
        print("FULL RERUN recommended |", plan.fallback_reason)
        return
    if not plan.inputs:
        print("No tracked widgets")
    for name in plan.inputs:
        print(f"{name} changed:")
        affected = plan.affected(name)
        if not affected:
            print("  No downstream statements")
        for step in affected:
            print(f"  L{step.line} {step.target or 'output'} <- {', '.join(step.reads)}")


if __name__ == "__main__":
    main()

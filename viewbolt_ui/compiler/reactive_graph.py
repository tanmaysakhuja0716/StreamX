"""Build a diagnostic graph from ViewBolt source without executing the app.

Node IDs are zero-based indexes in this version of the analyzed source.
They are not persistent widget keys. Any source edit requires a new graph.
"""
import argparse
from dataclasses import asdict, dataclass, field
import json
from pathlib import Path
import sys
from types import MappingProxyType
from typing import Mapping, Tuple

from .reactive_analysis import Analysis, analyze


@dataclass(frozen=True)
class DependencyGraph:
    analysis: Analysis
    inputs: Mapping[str, int] = field(init=False)
    children: Tuple[Tuple[int, ...], ...] = field(init=False)

    def __post_init__(self):
        steps = self.analysis.steps
        if self.analysis.fallback_reason and steps:
            raise ValueError("A fallback graph cannot contain a partial plan")
        inputs = {}
        edges = [[] for _ in steps]
        for index, step in enumerate(steps):
            if step.kind == "widget":
                if not step.target or step.target in inputs or step.parents:
                    raise ValueError(f"Invalid widget node {index}")
                inputs[step.target] = index
            for parent in step.parents:
                if not 0 <= parent < index:
                    raise ValueError(f"Invalid edge {parent} -> {index}")
                edges[parent].append(index)
        object.__setattr__(self, "inputs", MappingProxyType(inputs))
        object.__setattr__(self, "children", tuple(map(tuple, edges)))

    def affected_ids(self, *changed):
        """Visit only downstream edges. Shared nodes appear once in source order."""
        if self.analysis.fallback_reason:
            raise ValueError(self.analysis.fallback_reason)
        unknown = set(changed).difference(self.inputs)
        if unknown:
            raise ValueError("Unknown widget variables: " + ", ".join(sorted(unknown)))
        pending = [self.inputs[name] for name in dict.fromkeys(changed)]
        affected = set()
        while pending:
            for child in self.children[pending.pop()]:
                if child not in affected:
                    affected.add(child)
                    pending.append(child)
        # The analyzer emits definitions before uses, so ID order is topological.
        return tuple(sorted(affected))

    def to_dict(self):
        """Export metadata only. No Python source or literal widget values."""
        return {
            "version": 1,
            "dependencyEngine": "beniget",
            "fallback_reason": self.analysis.fallback_reason,
            "inputs": dict(self.inputs),
            "nodes": [
                {"id": i, **asdict(step), "children": self.children[i]}
                for i, step in enumerate(self.analysis.steps)
            ],
        }


def build_graph(source, filename="<viewbolt>"):
    return DependencyGraph(analyze(source, filename))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("app", help="Source file or - for stdin")
    parser.add_argument("--changed", nargs="+", metavar="NAME",
                        help="Simulate one batch of widget changes")
    parser.add_argument("--json", action="store_true", help="Print graph metadata")
    args = parser.parse_args()
    source = sys.stdin.read() if args.app == "-" else Path(args.app).read_text(encoding="utf-8-sig")
    graph = build_graph(source, args.app)
    reason = graph.analysis.fallback_reason
    batches = [args.changed] if args.changed else [[name] for name in graph.inputs]
    try:
        plans = [] if reason else [
            {"changed": names, "affected_ids": graph.affected_ids(*names)}
            for names in batches
        ]
    except ValueError as error:
        parser.error(str(error))
    if args.json:
        print(json.dumps({**graph.to_dict(), "plans": plans}, indent=2))
        return
    if reason:
        print("FULL RERUN recommended |", reason)
        return
    steps = graph.analysis.steps
    if not graph.inputs:
        print("No tracked widgets")
    for plan in plans:
        labels = []
        for i in plan["affected_ids"]:
            step = steps[i]
            labels.append(f"L{step.line} {step.target or 'output'}")
        print(", ".join(plan["changed"]), "->", ", ".join(labels) or "(none)")


if __name__ == "__main__":
    main()

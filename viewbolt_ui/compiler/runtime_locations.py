"""Build a dev-only statement index across ViewBolt rewrites and Transcrypt."""
import ast
import json
from pathlib import Path
import re
import uuid


class SourceLocations:
    def __init__(self, root, debug=False):
        self.root = Path(root).resolve()
        self.debug = debug
        self.prefix = "sxloc_" + uuid.uuid4().hex
        self.records = []
        self.ids = {}

    def _pair(self, path, lines, line, kind):
        filename = Path(path).resolve().relative_to(self.root).as_posix()
        key = (filename, line, kind)
        if key not in self.ids:
            self.ids[key] = len(self.records)
            record = [filename, line, kind]
            if self.debug:
                text = lines[line - 1].strip()
                record.append(text[:300] + ("…" if len(text) > 300 else ""))
            self.records.append(record)
        ident = self.ids[key]
        # Only opaque numeric IDs pass through the compiler. No source text
        # or filenames are interpolated into JavaScript pragmas.
        return tuple(ast.parse(
            f"__pragma__('js', '{{}}', '/*{self.prefix}:{ident}:{edge}*/')"
        ).body[0] for edge in ("S", "E"))

    def mark(self, source, path):
        lines = source.split("\n")
        pair = self._pair

        class Statements(ast.NodeTransformer):
            def visit(self, node):
                if isinstance(node, ast.ClassDef):
                    # A class body becomes an object literal. Only mark its methods.
                    for stmt in node.body:
                        if isinstance(stmt, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)):
                            self.visit(stmt)
                    return node
                result = super().visit(node)
                if not isinstance(node, ast.stmt) or isinstance(node, (
                    ast.Import, ast.ImportFrom, ast.FunctionDef, ast.AsyncFunctionDef,
                    ast.Global, ast.Nonlocal, ast.Pass, ast.Try
                )):
                    return result
                if isinstance(node, ast.Expr) and (
                    isinstance(node.value, ast.Constant) or
                    (isinstance(node.value, ast.Call) and isinstance(node.value.func, ast.Name)
                     and node.value.func.id == "__pragma__")
                ):
                    return result
                start, end = pair(path, lines, node.lineno, "statement")
                return [start, result, end]

        tree = Statements().visit(ast.parse(source))
        return ast.unparse(ast.fix_missing_locations(tree))

    def blocks(self, extra, source, path):
        # The planner supplies original lines, including the input and
        # callback lowering maps. A block can cover several expressions.
        if "sx_reactive_graph =" not in extra:
            return extra
        tree = ast.parse(extra)
        graph = next((s.value.value for s in tree.body if isinstance(s, ast.Assign)
                      and isinstance(s.targets[0], ast.Name)
                      and s.targets[0].id == "sx_reactive_graph"
                      and isinstance(s.value, ast.Constant)), None)
        if not graph:
            return extra
        locations = {"_sx_block_" + str(n["id"]): n["line"]
                     for n in json.loads(graph)["nodes"]}
        lines = source.split("\n")
        for fn in tree.body:
            if not isinstance(fn, ast.FunctionDef):
                continue
            line = locations.get(fn.name)
            if type(line) is int and 1 <= line <= len(lines):
                start, end = self._pair(path, lines, line, "block")
                fn.body = [start, *fn.body, end]
        return "\n\n" + ast.unparse(ast.fix_missing_locations(tree)) + "\n"

    def index(self, text):
        """Collapse matched spans. Never approximate across unmarked gaps."""
        marker = re.compile(r"\s*/\*" + self.prefix + r":(\d+):([SE])\*/;?\s*")
        out, stack, spans = [], [], []
        valid = True
        for line in text.split("\n"):
            match = marker.fullmatch(line)
            if match:
                ident = int(match[1])
                if match[2] == "S":
                    stack.append(ident)
                elif not stack or stack.pop() != ident:
                    valid = False
                continue
            out.append(line)
            if stack:
                number = len(out)
                if spans and spans[-1][1] == number - 1 and spans[-1][2] == stack[-1]:
                    spans[-1][1] = number
                else:
                    spans.append([number, number, stack[-1]])
        return "\n".join(out), spans if valid and not stack else []

    def finish(self, output):
        modules = {}
        for file in output.glob("*.js"):
            text = file.read_text(encoding="utf-8")
            if self.prefix not in text:
                continue
            cleaned, spans = self.index(text)
            file.write_text(cleaned, encoding="utf-8")
            if spans:
                modules[file.name] = spans
        if modules:
            data = dict(version=1, modules=modules, records=self.records)
            with (output / "viewbolt_entry.js").open("a", encoding="utf-8") as stream:
                stream.write("\nexport const __viewbolt_locations__ = ")
                stream.write(json.dumps(data, separators=(",", ":"), ensure_ascii=True))
                stream.write(";\n")

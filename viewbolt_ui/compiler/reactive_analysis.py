"""Validate ViewBolt statements and attach Beniget-resolved dependency edges."""
import argparse
import ast
from dataclasses import dataclass
from pathlib import Path
import sys
from typing import Optional, Tuple

from .reactive_bindings import Bindings
from .reactive_session import SessionReads
from .reactive_widgets import (
    CHOICES, WIDGETS as _WIDGETS, OUTPUTS as _OUTPUTS, OUTPUT_OPTIONS,
)
from .reactive_flow import (
    Unsupported as _Unsupported, branch_assignment, check_expression, validate_helper,
)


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
    if method == "feedback":
        if (len(call.args) != 1 or not isinstance(call.args[0], ast.Constant)
                or call.args[0].value not in ("thumbs", "faces", "stars")
                or set(options) - {"key", "disabled"}):
            raise _Unsupported("feedback needs a fixed mode and static options")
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
    allowed = {"label", "key", "help", "width", "disabled", "label_visibility"}
    if method == "button":
        allowed.update({"type", "icon", "use_container_width"})
        if len(call.args) > 1:
            raise _Unsupported("button expects one positional label")
    else:
        allowed.update({"value", "min_value", "max_value", "step", "placeholder", "format"})
    if method in ("input", "text_input", "text_area"):
        allowed.update({"type", "live", "max_chars", "height"})
    if method in CHOICES:
        allowed.update({"options", "index", "horizontal", "selection_mode"})
        mode = options.get("selection_mode", ast.Constant("single"))
        if not isinstance(mode, ast.Constant) or mode.value != "single":
            raise _Unsupported("multiple selection needs full rerun")
    if set(options) - allowed or len(options) != len(call.keywords):
        raise _Unsupported("dynamic arguments or unsupported widget option")
    for index, arg in enumerate([*call.args, *options.values()]):
        if method in CHOICES and (arg is options.get("options") or
                (index == 1 and len(call.args) >= 2)):
            if (not isinstance(arg, (ast.List, ast.Tuple)) or not arg.elts or
                    not all(isinstance(x, ast.Constant) and type(x.value) in
                            (str, bool, int, float) for x in arg.elts)):
                raise _Unsupported("selection needs fixed scalar choices")
            continue
        check_expression(arg)
        if any(isinstance(n, ast.Name) for n in ast.walk(arg)):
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


def _output_call(call, modules, helpers, *, conditional=False):
    method = _method(call, modules)
    if method not in _OUTPUTS:
        raise _Unsupported("unsupported output")
    allowed = OUTPUT_OPTIONS.get(method, ())
    names = {k.arg for k in call.keywords}
    if len(names) != len(call.keywords) or any(k not in allowed for k in names):
        raise _Unsupported("unsupported output options")
    if method == "set_page_config" and (conditional or call.args or
            any(not isinstance(k.value, ast.Constant) for k in call.keywords)):
        raise _Unsupported("page configuration must be unconditional and static")
    for arg in call.args:
        check_expression(arg, helpers)
    for keyword in call.keywords:
        check_expression(keyword.value, helpers)
    return call.func.value.id


def _conditional_output(stmt, modules, helpers):
    aliases = set()

    def visit(item):
        if isinstance(item, ast.If):
            check_expression(item.test, helpers)
            for child in item.body + item.orelse:
                visit(child)
        elif isinstance(item, ast.Pass):
            return
        elif isinstance(item, ast.Expr) and _method(item.value, modules) in _OUTPUTS:
            aliases.add(_output_call(item.value, modules, helpers, conditional=True))
        else:
            raise _Unsupported("unsupported actions or partial assignment")

    try:
        visit(stmt)
    except _Unsupported as error:
        raise _Unsupported("If: " + str(error)) from None
    if len(aliases) != 1:
        raise _Unsupported("If needs a single output adapter")
    return aliases.pop()


def check_output(stmt, modules, helpers):
    if isinstance(stmt, ast.If):
        return _conditional_output(stmt, modules, helpers)
    if not isinstance(stmt, ast.Expr) or _method(stmt.value, modules) not in _OUTPUTS:
        raise _Unsupported("untracked statement " + type(stmt).__name__)
    return _output_call(stmt.value, modules, helpers)


def analyze_program(source, filename="<viewbolt>", session_inputs=None, *, allow_captures=False):
    """Keep syntax errors visible. Unsupported code invalidates the whole plan."""
    tree = ast.parse(source, filename=filename)
    modules, widgets, definitions, steps = set(), set(), set(), []
    slots, layout = {}, []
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
                    if item.name not in {"viewbolt", "streamlit"}:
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
                validate_helper(stmt, helpers, definitions if allow_captures else ())
                helpers[stmt.name] = stmt
                continue
            stmt = branch_assignment(session.visit(stmt))
            tree.body[index] = stmt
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
                    if method != "button":
                        session.register(stmt.value, target)
                    kind = "widget"
                else:
                    kind = "compute"
                    check_expression(stmt.value, helpers)
            else:
                kind = "output"
                ui_alias = check_output(stmt, modules, helpers)
            if target is not None:
                definitions.add(target)
                slots[index] = (target, len(layout))
            layout.append((index, kind, target, ui_alias))

        if layout:
            bindings = Bindings(tree)
        for index, kind, target, ui_alias in layout:
            stmt = tree.body[index]
            reads, parents, closure = bindings.block(index, tree, slots)
            if kind == "widget" and parents:
                raise _Unsupported("dynamic widget dependency")
            steps.append(Step(stmt.lineno, kind, target, reads, parents))
            blocks.append((stmt, ui_alias, closure))
    except _Unsupported as error:
        line = getattr(error, "line", None) or stmt.lineno
        return Analysis(fallback_reason=f"line {line}: {error}"), ()
    return Analysis(tuple(steps)), tuple(blocks)


def analyze(source, filename="<viewbolt>"):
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

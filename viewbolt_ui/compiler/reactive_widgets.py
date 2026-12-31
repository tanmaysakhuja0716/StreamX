"""Model eager scalar inputs once, before building either reactive plan.

A call in a skipped branch is not an input. Never pull calls out of such
branches, helper bodies, generator expressions or short-circuit operands.
"""
import ast
from .reactive_flow import Unsupported

CHOICES = {"radio", "selectbox", "select_slider", "pills", "segmented_control"}
WIDGETS = CHOICES | {
    "input", "text_input", "text_area", "number_input", "slider", "checkbox",
    "toggle", "color_picker", "date_input", "time_input", "datetime_input",
    "pagination", "button", "feedback"
}
OUTPUTS = {
    "write", "text", "title", "header", "subheader", "caption",
    "success", "info", "warning", "error", "metric", "markdown", "divider",
    "badge", "code", "latex", "space", "progress", "image", "link_button",
    "set_page_config",
}

# These methods are rendered as statements. No returned handle is retained.
# Allow only data options that the ordinary adapter can consume.
OUTPUT_OPTIONS = {
    "metric": {"label", "value", "delta", "delta_color", "border", "width", "height",
               "help", "label_visibility"},
    "progress": {"value", "text", "width"},
    "image": {"caption", "width", "use_container_width"},
    "link_button": {"label", "url", "icon", "type", "help", "disabled",
                    "use_container_width", "width"},
    "code": {"language", "line_numbers", "wrap_lines", "height", "width"},
    "space": {"size"},
    "set_page_config": {"page_title", "page_icon", "layout", "initial_sidebar_state"},
}

# The adapter must not retain an initial disabled flag in its event closure.
# These controls can be disabled through native HTML properties alone.
DYNAMIC_DISABLED = {
    "button", "text_input", "text_area", "input", "number_input", "checkbox",
    "toggle", "slider", "selectbox", "radio", "color_picker", "select_slider",
    "pills", "segmented_control",
    "date_input", "time_input", "datetime_input"
}


def normalize_inputs(source, line_map):
    tree = ast.parse(source)
    occupied = {n.id for n in ast.walk(tree) if isinstance(n, ast.Name)}
    occupied.update(n.arg for n in ast.walk(tree) if isinstance(n, ast.arg))
    occupied.update(n.name for n in ast.walk(tree) if isinstance(n, ast.FunctionDef))
    occupied.update(n.asname or n.name for n in ast.walk(tree) if isinstance(n, ast.alias))
    aliases, specs, body = set(), {}, []
    serial = 0

    def name():
        nonlocal serial
        while True:
            serial += 1
            symbol = "_sx_input_" + str(serial)
            if symbol not in occupied:
                occupied.add(symbol)
                return symbol

    def method(call):
        if (isinstance(call, ast.Call) and isinstance(call.func, ast.Attribute)
                and isinstance(call.func.value, ast.Name) and call.func.value.id in aliases):
            return call.func.attr

    def emit(key, expr):
        body.append(ast.copy_location(ast.Assign(
            targets=[ast.Name(id=key, ctx=ast.Store())], value=expr), expr))

    def bind(key, call):
        kind = method(call)
        meta = {}
        if kind == "button":
            meta["pulse"] = True
        for kw in list(call.keywords):
            if kw.arg != "disabled" or isinstance(kw.value, ast.Constant):
                continue
            if kind not in DYNAMIC_DISABLED or "disabled_by" in meta:
                raise Unsupported("dynamic disabled is unsupported on " + kind)
            # Evaluate in source order. Keep the control mounted when this
            # flag changes, preserving its value, focus and event listeners.
            flag = name()
            emit(flag, kw.value)
            meta["disabled_by"] = flag
            call.keywords.remove(kw)
        if meta:
            specs[key] = meta

    def eager(expr):
        kind = method(expr)
        if kind in WIDGETS:
            key = name()
            bind(key, expr)
            emit(key, expr)
            return ast.copy_location(ast.Name(id=key, ctx=ast.Load()), expr)
        if isinstance(expr, ast.UnaryOp):
            expr.operand = eager(expr.operand)
        elif isinstance(expr, ast.BoolOp):
            expr.values[0] = eager(expr.values[0])
        elif isinstance(expr, ast.IfExp):
            expr.test = eager(expr.test)
        elif isinstance(expr, ast.Compare):
            expr.left = eager(expr.left)
            expr.comparators[0] = eager(expr.comparators[0])
        elif isinstance(expr, ast.BinOp):
            expr.left, expr.right = eager(expr.left), eager(expr.right)
        elif kind in OUTPUTS:
            expr.args = [eager(a) for a in expr.args]
        return expr

    for stmt in tree.body:
        if isinstance(stmt, ast.Import):
            aliases.update(item.asname or item.name for item in stmt.names
                           if item.name in {"streamlit", "viewbolt"})
        elif isinstance(stmt, ast.If):
            stmt.test = eager(stmt.test)
        elif (isinstance(stmt, ast.Assign) and len(stmt.targets) == 1
              and isinstance(stmt.targets[0], ast.Name)):
            if method(stmt.value) in WIDGETS:
                bind(stmt.targets[0].id, stmt.value)
            else:
                stmt.value = eager(stmt.value)
        elif isinstance(stmt, ast.Expr):
            if method(stmt.value) in WIDGETS:
                eager(stmt.value)
                continue
            if method(stmt.value) in OUTPUTS:
                stmt.value = eager(stmt.value)
        body.append(stmt)
    if not serial:
        return source, specs, line_map
    lines, mapped = [], {}
    for stmt in body:
        mapped[len(lines) + 1] = line_map.get(stmt.lineno, stmt.lineno)
        lines.extend(ast.unparse(ast.fix_missing_locations(stmt)).split("\n"))
    return "\n".join(lines), specs, mapped


def annotate(graph, specs):
    available = set()
    remaining = set(specs)
    for node in graph["nodes"]:
        target = node["target"]
        if target in specs:
            meta = specs[target]
            if node["kind"] != "widget" or (
                    "disabled_by" in meta and meta["disabled_by"] not in available):
                raise Unsupported("invalid reactive control dependency")
            node.update(meta)
            remaining.discard(target)
        if target:
            available.add(target)
    if remaining:
        raise Unsupported("missing reactive control")

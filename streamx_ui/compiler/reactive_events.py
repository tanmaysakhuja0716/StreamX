"""Lower a declaration and literal counter actions into graph input metadata."""
import ast
from .reactive_session import SessionReads


def lower_events(source):
    # Unsupported shapes go through ordinary analysis and full-rerun fallback.
    if "setdefault" not in source or "button" not in source:
        return source, {}
    tree = ast.parse(source)
    modules = set()
    reads = SessionReads(modules)
    specs, labels, keys = {}, set(), set()
    taken = {n.id for n in ast.walk(tree) if isinstance(n, ast.Name)}
    if any(name.startswith("_sx_event_") for name in taken):
        return source, {}
    if any(isinstance(n, ast.alias) and (n.asname or n.name).startswith("_sx_event_")
           for n in ast.walk(tree)):
        return source, {}
    lines = source.splitlines(keepends=True)
    replacements = []
    phase = "declarations"
    for stmt in tree.body:
        if isinstance(stmt, ast.Import):
            for item in stmt.names:
                if item.name in ("streamx", "streamlit"):
                    modules.add(item.asname or item.name)
            continue
        if isinstance(stmt, ast.Expr) and isinstance(stmt.value, ast.Call):
            call = stmt.value
            if (isinstance(call.func, ast.Attribute) and call.func.attr == "setdefault"
                    and reads.is_session(call.func.value)):
                if (phase != "declarations" or len(call.args) != 2 or call.keywords
                        or not all(isinstance(a, ast.Constant) for a in call.args)):
                    return source, {}
                key, initial = [a.value for a in call.args]
                if (type(key) is not str or not key.isidentifier() or key.startswith("_")
                        or key in keys or key in {"get","keys","items","values","clear","pop",
                                                "setdefault","update","constructor","toString",
                                                "valueOf","toJSON","hasOwnProperty"}
                        or key.startswith("py_") or type(initial) is not int
                        or abs(initial) > 9007199254740991):
                    return source, {}
                keys.add(key)
                name = "_sx_event_state_" + str(len(keys))
                reads.bindings[key] = name
                specs[name] = dict(role="state", key=key, initial=initial)
                replacements.append((stmt, name + " = " + str(initial)))
                continue
        if (isinstance(stmt, ast.If) and isinstance(stmt.test, ast.Call)
                and isinstance(stmt.test.func, ast.Attribute)
                and isinstance(stmt.test.func.value, ast.Name)
                and stmt.test.func.value.id in modules and stmt.test.func.attr == "button"):
            call = stmt.test
            if (phase == "outputs" or stmt.orelse or len(stmt.body) != 1 or call.keywords
                    or len(call.args) != 1 or not isinstance(call.args[0], ast.Constant)
                    or type(call.args[0].value) is not str or call.args[0].value in labels):
                return source, {}
            label = call.args[0].value
            action = stmt.body[0]
            if isinstance(action, ast.Assign) and len(action.targets) == 1:
                target, op = action.targets[0], "set"
            elif isinstance(action, ast.AugAssign) and isinstance(action.op, (ast.Add, ast.Sub)):
                target, op = action.target, "add" if isinstance(action.op, ast.Add) else "sub"
            else:
                return source, {}
            if isinstance(target, ast.Attribute) and reads.is_session(target.value):
                key = target.attr
            elif (isinstance(target, ast.Subscript) and reads.is_session(target.value)
                  and isinstance(target.slice, ast.Constant)):
                key = target.slice.value
            else:
                return source, {}
            if (key not in keys or not isinstance(action.value, ast.Constant)
                    or type(action.value.value) is not int or action.value.value > 9007199254740991):
                return source, {}
            phase = "actions"
            labels.add(label)
            name = "_sx_event_button_" + str(len(labels))
            specs[name] = dict(role="button", label=label, state=reads.bindings[key],
                               op=op, amount=action.value.value)
            replacements.append((stmt, name + " = False"))
            continue
        phase = "outputs"
        if any(isinstance(node, ast.keyword) and node.arg == "key"
               and isinstance(node.value, ast.Constant) and node.value.value in keys
               for node in ast.walk(stmt)):
            return source, {}
    if not labels:
        return source, {}
    # Preserve original source line positions. Reject shared statement lines.
    for stmt, text in replacements:
        start, end = stmt.lineno - 1, stmt.end_lineno
        if stmt.col_offset or lines[end-1].encode()[stmt.end_col_offset:].strip().lstrip().startswith(b";"):
            return source, {}
        lines[start:end] = [text + "\n"] + ["\n"] * (end - start - 1)
    # Resolve state references using the same binding mechanism as Step 51.
    return "".join(lines), specs

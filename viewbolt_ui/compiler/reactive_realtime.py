"""Model live scalar snapshots and explicit button effects. No user code runs."""
import ast
import json
from .reactive_flow import Unsupported

_FIELDS = set("status connected latest received dropped reconnects transcript "
              "event_name last_event_id last_error close_code".split())
_GETTERS = {"get_status": "status", "is_connected": "connected", "get_error": "last_error"}
_PREFIX = "_sx_realtime_"


def lower_realtime(source):
    if "websocket" not in source and "sse" not in source:
        return None
    tree = ast.parse(source)
    aliases = {a.asname or a.name for stmt in tree.body if isinstance(stmt, ast.Import)
               for a in stmt.names if a.name in ("viewbolt", "streamlit")}

    def method(call, names):
        if (isinstance(call, ast.Call) and isinstance(call.func, ast.Attribute)
                and isinstance(call.func.value, ast.Name) and call.func.value.id in names):
            return call.func.attr
        return None

    declarations = [s for s in tree.body if isinstance(s, ast.Assign)
                    and method(s.value, aliases) in ("sse", "websocket")]
    if not declarations:
        return None
    if len(aliases) != 1 or any(isinstance(n, (ast.FunctionDef, ast.AsyncFunctionDef,
            ast.ClassDef, ast.Lambda, ast.comprehension, ast.ImportFrom)) for n in ast.walk(tree)):
        raise Unsupported("live subscriptions need unambiguous module scope")
    if any(n.id.startswith(_PREFIX) or (n.id in aliases and isinstance(n.ctx, ast.Store))
           for n in ast.walk(tree) if isinstance(n, ast.Name)):
        raise Unsupported("reserved live binding")
    channels, keys, events, actions, text = {}, set(), {}, {}, set()
    body, lines = [], {}

    def emit(stmt, line):
        lines[len(body) + 1] = line
        body.extend(ast.unparse(ast.fix_missing_locations(stmt)).split("\n"))

    def assign(name, value, line):
        emit(ast.Assign(targets=[ast.Name(id=name, ctx=ast.Store())], value=value), line)

    def require(ok):
        if not ok:
            raise Unsupported("unsupported live subscription or button action")

    all_names = set()
    for stmt in declarations:
        require(len(stmt.targets) == 1 and isinstance(stmt.targets[0], ast.Name))
        name = stmt.targets[0].id
        require(name not in aliases and name not in all_names and
                sum(isinstance(n, ast.Name) and n.id == name and isinstance(n.ctx, ast.Store)
                    for n in ast.walk(tree)) == 1)
        all_names.add(name)

    class Snapshot(ast.NodeTransformer):
        def read(self, name, field, args=None):
            require(field in _FIELDS or (field == "json_value" and args))
            key = field if args is None else json.dumps(args, allow_nan=False)
            channel = channels[name]
            if key not in channel["fields"]:
                target = _PREFIX + "value_" + str(len(events))
                channel["fields"][key] = target
                events[target] = {"role": "live", "channel": name, "field": field, "args": args}
                assign(target, ast.Constant(None), channel["line"])
            return ast.Name(id=channel["fields"][key], ctx=ast.Load())

        def visit_Name(self, node):
            require(node.id not in all_names)
            return node

        def visit_Call(self, node):
            member = method(node, channels)
            if member == "json_value":
                require(not node.keywords and len(node.args) in (1, 2)
                        and all(isinstance(x, ast.Constant) for x in node.args)
                        and type(node.args[0].value) is str
                        and type(node.args[-1].value) in (type(None), str, int, float, bool))
                return self.read(node.func.value.id, member, [x.value for x in node.args])
            if member in _GETTERS and not node.args and not node.keywords:
                return self.read(node.func.value.id, _GETTERS[member])
            return self.generic_visit(node)

        def visit_Attribute(self, node):
            if isinstance(node.value, ast.Name) and node.value.id in channels:
                require(isinstance(node.ctx, ast.Load))
                return self.read(node.value.id, node.attr)
            return self.generic_visit(node)

    snapshot = Snapshot()
    for stmt in tree.body:
        if stmt in declarations:
            call = stmt.value
            name, kind = stmt.targets[0].id, method(call, aliases)
            require(len(call.args) == 1 and isinstance(call.args[0], ast.Constant)
                    and type(call.args[0].value) is str)
            url = call.args[0].value
            options = {}
            for kw in call.keywords:
                require(kw.arg and kw.arg not in options and not kw.arg.startswith("_"))
                if kw.arg in ("events", "protocols"):
                    require(isinstance(kw.value, (ast.Tuple, ast.List)) and all(
                        isinstance(x, ast.Constant) and type(x.value) is str for x in kw.value.elts))
                    options[kw.arg] = [x.value for x in kw.value.elts]
                else:
                    require(isinstance(kw.value, ast.Constant)
                            and type(kw.value.value) in (str, bool, int))
                    options[kw.arg] = kw.value.value
            key = (kind, str(options.get("key", url)))
            require(key not in keys)
            keys.add(key)
            channels[name] = dict(kind=kind, url=url, options=options, fields={}, line=stmt.lineno)
            continue
        if (isinstance(stmt, ast.If) and method(stmt.test, aliases) == "button"
                and len(stmt.body) == 1 and isinstance(stmt.body[0], ast.Expr)):
            call = stmt.body[0].value
            operation = method(call, channels)
            if operation:
                name = call.func.value.id
                require(not stmt.orelse and not call.keywords and operation in
                        {"send", "connect", "close", "reconnect", "clear_messages"})
                action = dict(channel=name, operation=operation)
                if operation == "send":
                    require(channels[name]["kind"] == "websocket" and len(call.args) == 1)
                    value = call.args[0]
                    if isinstance(value, ast.Name) and value.id in text:
                        action["input"] = value.id
                    else:
                        require(isinstance(value, ast.Constant) and type(value.value) is str)
                        action["literal"] = value.value
                else:
                    require(not call.args)
                target = _PREFIX + "button_" + str(len(actions))
                actions[target] = action
                assign(target, snapshot.visit(stmt.test), stmt.lineno)
                continue
        if (isinstance(stmt, ast.Assign) and len(stmt.targets) == 1 and
                isinstance(stmt.targets[0], ast.Name) and
                method(stmt.value, aliases) in ("text_input", "input", "text_area")):
            text.add(stmt.targets[0].id)
        emit(snapshot.visit(stmt), stmt.lineno)
    return "\n".join(body), events, lines, dict(channels=channels, actions=actions)

"""Recognize explicit request/display pairs. All other forms use runApp."""
import ast
from .reactive_flow import Unsupported


def method(call, owner):
    if (isinstance(call, ast.Call) and isinstance(call.func, ast.Attribute)
            and isinstance(call.func.value, ast.Name) and call.func.value.id == owner):
        return call.func.attr


def projection(node, response, batch_size=0):
    path = []
    while isinstance(node, ast.Subscript) and isinstance(node.slice, ast.Constant):
        key = node.slice.value
        if type(key) not in (str, int):
            raise Unsupported("unsupported response index")
        path.insert(0, key)
        node = node.value
    if (isinstance(node, ast.Call) and isinstance(node.func, ast.Attribute)
            and node.func.attr == "json" and not node.args and not node.keywords):
        owner, field = node.func.value, "json"
    elif (not path and isinstance(node, ast.Attribute)
          and node.attr in ("status_code", "text", "ok")):
        owner, field = node.value, node.attr
    else:
        raise Unsupported("HTTP response must be displayed directly")
    part = [field, path]
    if batch_size:
        if not (isinstance(owner, ast.Subscript) and isinstance(owner.slice, ast.Constant)
                and type(owner.slice.value) is int and 0 <= owner.slice.value < batch_size):
            raise Unsupported("get_many needs a fixed, in-range response index")
        part.append(owner.slice.value)
        owner = owner.value
    if not isinstance(owner, ast.Name) or owner.id != response:
        raise Unsupported("expected a direct response reference")
    return part


def lower_http(source):
    if "requests" not in source and "httpx2" not in source:
        return None
    tree = ast.parse(source)
    ui = http = library = None
    bodies, lines, specs, labels, responses = [], {}, {}, set(), set()
    bound = {x.id for x in ast.walk(tree) if isinstance(x, ast.Name) and isinstance(x.ctx, ast.Store)}

    def emit(stmt, line):
        pos = len(bodies) + 1
        lines[pos] = line
        bodies.extend(ast.unparse(stmt).split("\n"))
        return pos

    def pair(req, display, button, line):
        if not (ui and http and isinstance(req, ast.Assign) and len(req.targets) == 1
                and isinstance(req.targets[0], ast.Name) and isinstance(display, ast.Expr)
                and method(display.value, ui) == "write" and display.value.args
                and not display.value.keywords):
            raise Unsupported("expected response assignment followed by st.write")
        response = req.targets[0].id
        call = req.value
        verb = method(call, http)
        if verb not in ("get", "get_many", "post", "put", "patch", "delete") or len(call.args) != 1:
            raise Unsupported("unsupported HTTP call")
        if verb not in ("get", "get_many") and button is None:
            raise Unsupported("automatic writes require ordinary execution")
        if response in responses or sum(isinstance(n, ast.Name) and n.id == response
                and isinstance(n.ctx, ast.Store) for n in ast.walk(tree)) != 1:
            raise Unsupported("response name reused")
        responses.add(response)
        args = list(call.args)
        batch_size = 0
        if verb == "get_many":
            if not isinstance(args[0], (ast.List, ast.Tuple)) or not args[0].elts:
                raise Unsupported("reactive get_many needs an explicit nonempty URL list")
            args = list(args[0].elts)
            batch_size = len(args)
        if len(set(kw.arg for kw in call.keywords)) != len(call.keywords):
            raise Unsupported("duplicate HTTP argument")
        fields = []
        for kw in call.keywords:
            if kw.arg in ("headers", "params", "json") and isinstance(kw.value, ast.Dict):
                if kw.arg == "json" and verb in ("get", "get_many"):
                    raise Unsupported("GET body")
                keys = []
                for k in kw.value.keys:
                    if not isinstance(k, ast.Constant) or type(k.value) is not str:
                        raise Unsupported("dynamic HTTP key")
                    keys.append(k.value)
                fields.append([kw.arg, keys])
                args.extend(kw.value.values)
            elif kw.arg in {"timeout", "credentials"} or (batch_size and kw.arg == "max_concurrency"):
                fields.append([kw.arg, None])
                args.append(kw.value)
            else:
                raise Unsupported("unsupported HTTP options")
        parts = []
        for arg in display.value.args:
            if isinstance(arg, ast.Constant) and isinstance(arg.value, str):
                parts.append(["label", arg.value])
            else:
                parts.append(projection(arg, response, batch_size))
        if not any(part[0] != "label" for part in parts):
            raise Unsupported("missing response display")
        display.value.args = args
        pos = emit(display, line)
        specs[pos] = dict(method=verb, button=button, fields=fields, parts=parts)
        if library == "httpx2":
            specs[pos]["library"] = library
        if batch_size:
            specs[pos]["batchSize"] = batch_size

    seq = iter(tree.body)
    for stmt in seq:
        if isinstance(stmt, ast.Import):
            if len(stmt.names) != 1:
                raise Unsupported("separate HTTP imports required")
            item = stmt.names[0]
            name = item.asname or item.name
            if name in bound or name in (ui, http):
                raise Unsupported("shadowed import")
            if item.name in {"requests", "httpx2"}:
                if http is not None:
                    raise Unsupported("multiple HTTP clients require ordinary execution")
                library = item.name
                http = name
                continue
            if item.name in ("viewbolt", "streamlit"):
                ui = name
        if isinstance(stmt, ast.Assign) and http and method(stmt.value, http):
            pair(stmt, next(seq, None), None, stmt.lineno)
        elif isinstance(stmt, ast.If) and ui and method(stmt.test, ui) == "button":
            call = stmt.test
            if (len(call.args) != 1 or call.keywords or len(stmt.body) != 2 or stmt.orelse
                    or not isinstance(call.args[0], ast.Constant) or type(call.args[0].value) is not str
                    or not call.args[0].value or call.args[0].value in labels):
                raise Unsupported("expected one HTTP action per unique button")
            label = call.args[0].value
            labels.add(label)
            pair(*stmt.body, label, stmt.lineno)
        else:
            emit(stmt, stmt.lineno)
    if not specs:
        return None
    return "\n".join(bodies), specs, lines

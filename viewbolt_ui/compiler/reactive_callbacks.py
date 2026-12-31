"""Lower verified, named session actions without running user code."""
import ast

from .reactive_flow import Unsupported
from .reactive_session import SessionReads
from .reactive_widgets import WIDGETS

_RESERVED = set("get keys items values clear pop setdefault update constructor "
                "toString valueOf toJSON hasOwnProperty".split())
_CALLBACKS = {"on_click", "on_change"}


def _require(ok, why):
    if not ok:
        raise Unsupported("callback: " + why)


def _scalar(node, args):
    if isinstance(node, ast.Name) and node.id in args:
        return args[node.id]
    if isinstance(node, ast.Constant):
        value = node.value
    elif (isinstance(node, ast.UnaryOp) and isinstance(node.op, ast.USub)
          and isinstance(node.operand, ast.Constant) and type(node.operand.value) is int):
        value = -node.operand.value
    else:
        raise Unsupported("callback: expected a literal argument")
    _require(type(value) is bool or (type(value) is int and abs(value) < 2**53),
             "expected a boolean or safe integer")
    return value


def _slot(expr, reads):
    if isinstance(expr, ast.Attribute) and reads.is_session(expr.value):
        return expr.attr
    if (isinstance(expr, ast.Subscript) and reads.is_session(expr.value)
            and isinstance(expr.slice, ast.Constant) and type(expr.slice.value) is str):
        return expr.slice.value
    return None


def session_initializer(stmt, reads):
    if isinstance(stmt, ast.Expr) and isinstance(stmt.value, ast.Call):
        call = stmt.value
        if _slot(call.func, reads) == "setdefault" and isinstance(call.func, ast.Attribute):
            _require(len(call.args) == 2 and not call.keywords
                     and isinstance(call.args[0], ast.Constant), "invalid setdefault")
            return call.args[0].value, _scalar(call.args[1], {})
    if isinstance(stmt, ast.If) and isinstance(stmt.test, ast.Compare):
        test = stmt.test
        if (len(test.ops) == 1 and isinstance(test.ops[0], ast.NotIn)
                and reads.is_session(test.comparators[0]) and isinstance(test.left, ast.Constant)
                and len(stmt.body) == 1 and not stmt.orelse):
            item = stmt.body[0]
            if (isinstance(item, ast.Assign) and len(item.targets) == 1
                    and _slot(item.targets[0], reads) == test.left.value):
                return test.left.value, _scalar(item.value, {})
    return None


def check_state_key(key, states, keys):
    _require(type(key) is str and key.isidentifier() and not key.startswith(("_", "py_"))
             and key not in _RESERVED and key not in keys and key not in states,
             "ambiguous or reserved state key")


def _actions(fn, supplied, states, reads):
    params = fn.args
    _require(not (fn.decorator_list or fn.returns or getattr(fn, "type_params", None)
                  or params.defaults or params.kwonlyargs or params.vararg or params.kwarg
                  or params.posonlyargs), "unsupported signature")
    _require(len(params.args) == len(supplied) and all(
        not p.annotation and p.arg not in reads.modules for p in params.args),
        "callback argument mismatch or shadowed UI alias")
    args = {p.arg: _scalar(v, {}) for p, v in zip(params.args, supplied)}
    _require(len(args) == len(supplied), "duplicate parameter")
    return session_actions(fn.body, states, reads, args)


def session_actions(body, states, reads, args):
    """Use one action grammar for named callbacks and inline button bodies."""
    actions = []
    for stmt in body:
        if isinstance(stmt, ast.AugAssign):
            target, op, value = stmt.target, stmt.op, stmt.value
        elif isinstance(stmt, ast.Assign) and len(stmt.targets) == 1:
            target, op, value = stmt.targets[0], None, stmt.value
        else:
            raise Unsupported("callback: untracked statement " + type(stmt).__name__)
        key = _slot(target, reads)
        _require(key in states, "write needs an earlier session initializer")
        name, initial = states[key]
        if op is None and isinstance(value, ast.BinOp) and _slot(value.left, reads) == key:
            op, value = value.op, value.right
        if op is not None:
            amount = _scalar(value, args)
            _require(isinstance(op, (ast.Add, ast.Sub))
                     and type(initial) is int and type(amount) is int, "unsupported arithmetic")
            action = "add" if isinstance(op, ast.Add) else "sub"
        elif isinstance(value, ast.UnaryOp) and isinstance(value.op, ast.Not):
            _require(type(initial) is bool and _slot(value.operand, reads) == key,
                     "expected a boolean toggle of the same key")
            action, amount = "toggle", None
        else:
            action, amount = "set", _scalar(value, args)
            _require(type(amount) is type(initial), "session key would change type")
        actions.append(dict(state=name, op=action, amount=amount))
    return actions


def _verify_bindings(source, refs):
    # Resolve actual definitions rather than matching callback spellings.
    import beniget
    import gast
    tree = gast.parse(source)
    chains = beniget.DefUseChains()
    chains.visit(tree)
    uses = beniget.UseDefChains(chains).chains
    for index, keyword, definition in refs:
        call = tree.body[index].value
        ref = next(k.value for k in call.keywords if k.arg == keyword)
        found = list(uses.get(ref, ()))
        _require(len(found) == 1 and found[0].node is tree.body[definition],
                 "ambiguous function binding")


def lower_callbacks(source, specs, lines):
    tree = ast.parse(source)
    options = [n for n in ast.walk(tree) if isinstance(n, ast.keyword) and n.arg in _CALLBACKS]
    if not options:
        return None
    imports = [item for s in tree.body if isinstance(s, ast.Import) for item in s.names]
    _require(len(imports) == 1 and imports[0].name in {"viewbolt", "streamlit"},
             "expected one UI module")
    alias = imports[0].asname or imports[0].name
    import_index = next(i for i, stmt in enumerate(tree.body) if isinstance(stmt, ast.Import))
    _require(not any(isinstance(n, ast.Name) and n.id == alias
                     for stmt in tree.body[:import_index] for n in ast.walk(stmt)),
             "UI alias used before import")
    reads = SessionReads({alias})
    names = {kw.value.id for kw in options if isinstance(kw.value, ast.Name)}
    _require(all(isinstance(k.value, ast.Name) for k in options) and alias not in names,
             "expected a named function")
    keys = {str(k.value.value) for k in ast.walk(tree) if isinstance(k, ast.keyword)
            and k.arg == "key" and isinstance(k.value, ast.Constant)}
    allowed = {k.value for k in options}
    prefix = "_sx_callback_state_"
    for node in ast.walk(tree):
        if isinstance(node, ast.Name):
            _require(not node.id.startswith(prefix) and (node.id not in names or node in allowed)
                     and not (node.id == alias and isinstance(node.ctx, ast.Store)),
                     "name reused outside callback binding")
        elif isinstance(node, ast.FunctionDef):
            _require(node.name != alias and not node.name.startswith(prefix), "name collision")
    states, events, definitions, refs = {}, {}, {}, []
    output, mapped = [], {}
    for index, stmt in enumerate(tree.body):
        line = lines.get(stmt.lineno, stmt.lineno)
        if isinstance(stmt, ast.FunctionDef) and stmt.name in names:
            _require(stmt.name not in definitions, "duplicate definition")
            definitions[stmt.name] = index
            continue
        init = session_initializer(stmt, reads)
        if init is not None:
            key, value = init
            check_state_key(key, states, keys)
            name = prefix + str(len(states))
            states[key] = name, value
            events[name] = dict(role="state", key=key, initial=value)
            stmt = ast.parse(f"{name} = {value!r}").body[0]
        elif (isinstance(stmt, ast.Assign) and len(stmt.targets) == 1
              and isinstance(stmt.targets[0], ast.Name) and isinstance(stmt.value, ast.Call)):
            call = stmt.value
            kw = {item.arg: item.value for item in call.keywords}
            if _CALLBACKS.intersection(kw):
                _require(isinstance(call.func, ast.Attribute) and call.func.attr in WIDGETS
                         and isinstance(call.func.value, ast.Name) and call.func.value.id == alias,
                         "unsupported control")
                kind = "on_click" if call.func.attr == "button" else "on_change"
                _require(kind in kw and len(kw) == len(call.keywords) and "kwargs" not in kw
                         and None not in kw, "unsupported event options")
                fn = definitions.get(kw[kind].id)
                _require(fn is not None, "function must be defined before use")
                supplied = kw.get("args", ast.Tuple(elts=[]))
                _require(isinstance(supplied, (ast.List, ast.Tuple)), "expected static args")
                ops = _actions(tree.body[fn], supplied.elts, states, reads)
                specs.setdefault(stmt.targets[0].id, {})["callback"] = ops
                refs.append((index, kind, fn))
                call.keywords = [k for k in call.keywords if k.arg not in (kind, "args")]
        mapped[len(output) + 1] = line
        output.extend(ast.unparse(stmt).split("\n"))
    _require(len(refs) == len(options), "event outside an eager widget")
    _verify_bindings(source, refs)
    return "\n".join(output), events, mapped

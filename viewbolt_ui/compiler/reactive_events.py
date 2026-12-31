"""Recognize literal session defaults and inline button actions before analysis."""
import ast

from .reactive_callbacks import check_state_key, session_actions, session_initializer
from .reactive_flow import Unsupported
from .reactive_session import SessionReads


def lower_events(source):
    if "session_state" not in source:
        return source, {}
    tree = ast.parse(source)
    nodes = list(ast.walk(tree))
    # Named callbacks need their own binding check. Do not consume defaults
    # here, since the callback pass needs to see the original declarations.
    if any(isinstance(n, ast.keyword) and n.arg in {"on_click", "on_change"}
           for n in nodes):
        return source, {}
    prefix = "_sx_event_"
    for n in nodes:
        if isinstance(n, ast.Name) and n.id.startswith(prefix):
            return source, {}
        if isinstance(n, ast.alias) and (n.asname or n.name).startswith(prefix):
            return source, {}
        if isinstance(n, ast.FunctionDef) and n.name.startswith(prefix):
            return source, {}
    keys = {str(n.value.value) for n in nodes if isinstance(n, ast.keyword)
            and n.arg == "key" and isinstance(n.value, ast.Constant)}
    modules, states, specs = set(), {}, {}
    reads = SessionReads(modules)
    replacements = []
    observed = False
    buttons = 0

    for stmt in tree.body:
        if isinstance(stmt, ast.Import):
            modules.update(a.asname or a.name for a in stmt.names
                           if a.name in {"viewbolt", "streamlit"})
            continue
        init = session_initializer(stmt, reads)
        if init is not None:
            if observed:
                raise Unsupported("session initialization after a state read")
            key, initial = init
            check_state_key(key, states, keys)
            name = prefix + "state_" + str(len(states) + 1)
            states[key] = name, initial
            specs[name] = dict(role="state", key=key, initial=initial)
            replacements.append((stmt, f"{name} = {initial!r}"))
            continue

        # A plain display button must keep its normal pulse behavior.
        if (isinstance(stmt, ast.If) and isinstance(stmt.test, ast.Call)
                and isinstance(stmt.test.func, ast.Attribute)
                and isinstance(stmt.test.func.value, ast.Name)
                and stmt.test.func.value.id in modules and stmt.test.func.attr == "button"
                and any(isinstance(n, (ast.Assign, ast.AugAssign)) for n in stmt.body)
                and any(reads.is_session(n) for child in stmt.body for n in ast.walk(child))):
            if observed or stmt.orelse:
                raise Unsupported("session action would change an earlier read or has an else")
            call = stmt.test
            # Keep the actual widget call, including its key and styling.
            # State-dependent button options read the pre-click value.
            if any(reads.is_session(n) for n in ast.walk(call)):
                raise Unsupported("session button options read mutable session state")
            if any(kw.arg != "disabled" and not isinstance(kw.value, ast.Constant)
                   for kw in call.keywords):
                raise Unsupported("session button needs static options except disabled")
            label = (call.args[0] if call.args else
                     next((kw.value for kw in call.keywords if kw.arg == "label"), None))
            if not isinstance(label, ast.Constant) or type(label.value) is not str:
                raise Unsupported("session button needs a literal label")
            ops = session_actions(stmt.body, states, reads, {})
            buttons += 1
            name = prefix + "button_" + str(buttons)
            specs[name] = dict(role="button", label=label.value,
                               **(ops[0] if len(ops) == 1 else {"ops": ops}))
            replacements.append((stmt, f"{name} = {ast.unparse(call)}"))
            continue
        # A read before an action must see the previous value. The runtime
        # stages actions first, so that ordering requires ordinary execution.
        if any(reads.is_session(n) for n in ast.walk(stmt)):
            observed = True

    if not states:
        return source, {}
    lines = source.splitlines(keepends=True)
    for stmt, text in replacements:
        start, end = stmt.lineno - 1, stmt.end_lineno
        suffix = lines[end - 1].encode("utf-8")[stmt.end_col_offset:].lstrip()
        if stmt.col_offset or suffix.startswith(b";") or "\n" in text:
            raise Unsupported("session actions need separate statement lines")
        lines[start:end] = [text + "\n"] + ["\n"] * (end - start - 1)
    return "".join(lines), specs

"""Lower simple checkbox sections and versioned scalar lookup tables."""
import ast
from copy import deepcopy

from .reactive_flow import Unsupported


def _call(node, aliases):
    if isinstance(node, ast.Call) and isinstance(node.func, ast.Attribute):
        base = node.func.value
        if isinstance(base, ast.Name) and base.id in aliases:
            return node.func.attr
    return None


def _target(stmt):
    if (isinstance(stmt, ast.Assign) and len(stmt.targets) == 1
            and isinstance(stmt.targets[0], ast.Name)):
        return stmt.targets[0].id


class _Lookups(ast.NodeTransformer):
    def __init__(self):
        self.tables = {}
        self.pending = set()

    def mutate(self, stmt, defined):
        def scalar(value):
            if isinstance(value, ast.Name) and value.id in defined:
                return value
            if isinstance(value, ast.Constant) and type(value.value) in (int, float, bool, str, type(None)):
                return value
            raise Unsupported("assign complex expressions to a scalar before collection writes")

        if isinstance(stmt, ast.Expr) and isinstance(stmt.value, ast.Call):
            call = stmt.value
            fn = call.func
            if not (isinstance(fn, ast.Attribute) and isinstance(fn.value, ast.Name)
                    and fn.value.id in self.tables and fn.attr == "append"):
                return False
            name = fn.value.id
            table = self.tables[name]
            if not isinstance(table, ast.List) or len(call.args) != 1 or call.keywords:
                raise Unsupported("unsupported append")
            table.elts.append(scalar(call.args[0]))
        elif isinstance(stmt, ast.Assign) and len(stmt.targets) == 1:
            dest = stmt.targets[0]
            if not (isinstance(dest, ast.Subscript) and isinstance(dest.value, ast.Name)
                    and dest.value.id in self.tables):
                return False
            name = dest.value.id
            table = self.tables[name]
            if not isinstance(dest.slice, ast.Constant):
                raise Unsupported("dynamic collection write")
            key = dest.slice.value
            if isinstance(table, ast.List):
                if type(key) is not int or not 0 <= key < len(table.elts):
                    raise Unsupported("invalid list index")
                table.elts[key] = scalar(stmt.value)
            else:
                if type(key) is not str or key in ("__proto__", "constructor", "prototype"):
                    raise Unsupported("unsupported dictionary key")
                keys = [k.value for k in table.keys]
                if key in keys:
                    table.values[keys.index(key)] = scalar(stmt.value)
                else:
                    table.keys.append(dest.slice)
                    table.values.append(scalar(stmt.value))
        else:
            return False
        self.pending.add(name)
        return True

    def visit_Subscript(self, node):
        if isinstance(node.value, ast.Name) and node.value.id in self.tables:
            if not isinstance(node.ctx, ast.Load):
                raise Unsupported("collection write")
            self.pending.discard(node.value.id)
            node.value = deepcopy(self.tables[node.value.id])
            node.slice = self.visit(node.slice)
            return node
        return self.generic_visit(node)

    def visit_Name(self, node):
        if node.id in self.tables:
            raise Unsupported("collection escapes lookup")
        return node


def lower_sections(source):
    tree = ast.parse(source)
    aliases, flags, defined, private = set(), set(), set(), set()
    lookups = _Lookups()
    guards, labels, out, lines = {}, set(), [], {}
    changed = False

    def emit(stmt):
        text = ast.unparse(ast.fix_missing_locations(stmt))
        lines[1 + len(out)] = stmt.lineno
        out.extend(text.split("\n"))

    def register_widget(stmt):
        call = stmt.value
        if any(k.arg == "key" for k in call.keywords):
            raise Unsupported("keyed section widgets")
        if not call.args or not isinstance(call.args[0], ast.Constant):
            raise Unsupported("section requires fixed labels")
        identity = (_call(call, aliases), call.args[0].value)
        if identity in labels:
            raise Unsupported("duplicate control")
        labels.add(identity)

    for stmt in tree.body:
        if isinstance(stmt, ast.Import):
            aliases.update(a.asname or a.name for a in stmt.names
                           if a.name in ("viewbolt", "streamlit"))
            emit(stmt)
            continue
        if any(isinstance(n, ast.Name) and n.id in private for n in ast.walk(stmt)):
            raise Unsupported("section variable used outside its branch")
        if lookups.mutate(stmt, defined):
            continue
        target = _target(stmt)
        if target and isinstance(stmt.value, (ast.List, ast.Dict)):
            table = stmt.value
            if target in defined or target in aliases or target in lookups.tables:
                raise Unsupported("table redefinition")
            if isinstance(table, ast.Dict):
                if not all(isinstance(k, ast.Constant) and type(k.value) is str
                           and k.value not in ("__proto__", "constructor", "prototype")
                           for k in table.keys):
                    raise Unsupported("dictionary needs literal string keys")
                if len({k.value for k in table.keys}) != len(table.keys):
                    raise Unsupported("duplicate dictionary key")
                values = table.values
            else:
                values = table.elts
            if not all((isinstance(x, ast.Constant) and type(x.value) in
                        (int, str, float, bool, type(None))) or
                       (isinstance(x, ast.Name) and x.id in defined) for x in values):
                raise Unsupported("only scalar table entries")
            lookups.tables[target] = table
            changed = True
            continue
        if lookups.tables and isinstance(stmt, ast.FunctionDef):
            raise Unsupported("table in helper scope")
        stmt = lookups.visit(stmt)
        if target:
            defined.add(target)
            method = _call(stmt.value, aliases)
            if method == "checkbox":
                flags.add(target)
        if (isinstance(stmt, ast.If) and isinstance(stmt.test, ast.Name)
                and stmt.test.id in flags and not stmt.orelse
                and any(_target(s) and _call(s.value, aliases) in
                        {"slider", "number_input", "text_input", "checkbox"} for s in stmt.body)):
            guard = stmt.test.id
            changed = True
            for child in stmt.body:
                name = _target(child)
                if name:
                    if name in defined or name in private or name in aliases:
                        raise Unsupported("section redefinition")
                    private.add(name)
                    if _call(child.value, aliases) in {"slider","number_input","text_input","checkbox"}:
                        register_widget(child)
                        guards[name] = guard
                    else:
                        child.value = ast.IfExp(deepcopy(stmt.test), child.value, ast.Constant(None))
                    emit(child)
                elif isinstance(child, ast.Expr):
                    emit(ast.copy_location(ast.If(deepcopy(stmt.test), [child], []), child))
                else:
                    raise Unsupported("nested section")
        else:
            emit(stmt)
    if lookups.pending:
        raise Unsupported("unobserved collection mutation")
    if not changed:
        return source, {}, {}
    # Tables must not collide with another binding, including a later import.
    if set(lookups.tables) & aliases:
        raise Unsupported("shadowed table")
    return "\n".join(out), guards, lines

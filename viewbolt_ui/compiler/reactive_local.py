"""Analyze reachable sibling modules without importing or executing them."""
import ast
from pathlib import Path

from .reactive_advanced import INPUTS, PURE, method, need, plan, refs


def imports(stmt):
    need(isinstance(stmt, ast.ImportFrom) and not stmt.level and
         stmt.module and stmt.module.isidentifier())
    for alias in stmt.names:
        need(alias.name.isidentifier() and not alias.asname)
        yield alias.name, (stmt.module, alias.name)


def local_plan(source, base_dir, entry_file, reachable, *, widget_specs=None, line_map=None):
    root = Path(base_dir).resolve()
    entry = Path(entry_file).resolve()
    allowed = {Path(p).resolve() for p in reachable} - {entry}
    tree = ast.parse(source)
    ui_import = tree.body[0]
    need(isinstance(ui_import, ast.Import) and len(ui_import.names) == 1)
    alias = ui_import.names[0]
    need(alias.name in ('viewbolt', 'streamlit'))
    ui = alias.asname or alias.name
    modules, visiting = {}, set()

    def load(name):
        if name in modules:
            return modules[name]
        need(name not in visiting and len(visiting) < 32)
        visiting.add(name)
        path = root / (name + '.py')
        need(path in allowed and path.resolve() == path and not (root / name).exists())
        items = ast.parse(path.read_text(encoding='utf-8')).body
        if ast.get_docstring(ast.Module(body=items, type_ignores=[])) is not None:
            items = items[1:]
        bindings, defs = {}, {}
        for stmt in items:
            if isinstance(stmt, ast.ImportFrom):
                for key, link in imports(stmt):
                    need(key not in bindings and key not in PURE and key != ui)
                    need(key in load(link[0])[1])
                    bindings[key] = link
            else:
                need(isinstance(stmt, ast.FunctionDef))
                need(not stmt.decorator_list and not stmt.returns and
                     not getattr(stmt, 'type_params', ()) and not stmt.args.defaults and
                     not stmt.args.kwonlyargs and not stmt.args.vararg and
                     not stmt.args.kwarg and not stmt.args.posonlyargs and
                     all(not arg.annotation for arg in stmt.args.args))
                need(stmt.name not in bindings and stmt.name not in PURE and stmt.name != ui)
                if ast.get_docstring(stmt) is not None:
                    stmt.body = stmt.body[1:]
                need(stmt.body)
                defs[stmt.name] = stmt
                bindings[stmt.name] = (name, stmt.name)
        visiting.remove(name)
        modules[name] = bindings, defs
        return modules[name]

    # Require unambiguous direct calls. No global data, rebinding, or
    # implicit capture of entry widgets by an imported function.
    selected, stack, ordered = {}, set(), []

    def include(link):
        module, key = link
        if key in selected:
            need(selected[key] == link)
            return
        need(link not in stack)
        stack.add(link)
        bindings, defs = load(module)
        need(key in defs)
        fn = defs[key]
        for dep in sorted(refs(fn) - PURE):
            need(dep in bindings)
            include(bindings[dep])
        stack.remove(link)
        need(key not in selected)
        selected[key] = link
        ordered.append(fn)

    pos = 1
    direct = set()
    while pos < len(tree.body) and isinstance(tree.body[pos], ast.ImportFrom):
        for key, link in imports(tree.body[pos]):
            need(key not in direct)
            direct.add(key)
            include(link)
        pos += 1
    need(direct)
    app = tree.body[pos:]
    for stmt in app:
        for node in ast.walk(stmt):
            if isinstance(node, ast.Name) and node.id in selected:
                need(isinstance(node.ctx, ast.Load) and node.id in direct)
            elif isinstance(node, ast.arg):
                need(node.arg not in selected)
            elif isinstance(node, ast.FunctionDef):
                need(node.name not in selected)
    split = 0
    while (split < len(app) and isinstance(app[split], ast.Assign)
           and method(app[split].value, ui) in INPUTS):
        split += 1
    # Only the analysis copy changes. Normal runApp retains its imports.
    tree.body = [ui_import] + app[:split] + ordered + app[split:]
    return plan(source, local_tree=tree, widget_specs=widget_specs, line_map=line_map)

"""Lower assignment expressions before Transcrypt 3.9.5 emits JS.

A setter captures the *enclosing* binding. Its argument stays at the
expression site, so an untaken branch never evaluates the right hand side.
"""
import ast


class _Bindings(ast.NodeTransformer):
    def __init__(self, tree):
        self.scope = None
        self.reserved = {v for n in ast.walk(tree) for _, v in ast.iter_fields(n)
                         if isinstance(v, str)}
        self.serial = 0

    def fresh(self):
        while True:
            self.serial += 1
            name = f"_sx_named_{self.serial}"
            if name not in self.reserved:
                return name

    def visit_NamedExpr(self, node):
        if self.scope is None:
            raise ValueError("Assignment expressions in lambda or class bodies "
                             "need a separate assignment in this version of ViewBolt")
        name = node.target.id
        if name not in self.scope:
            self.scope[name] = self.fresh()
        value = self.visit(node.value)
        return ast.copy_location(ast.Call(ast.Name(self.scope[name], ast.Load()), [value], []), node)

    def visit_Lambda(self, node):
        self.visit(node.args)
        outer, self.scope = self.scope, None
        node.body = self.visit(node.body)
        self.scope = outer
        return node

    def visit_ClassDef(self, node):
        node.decorator_list = [self.visit(d) for d in node.decorator_list]
        node.bases = [self.visit(b) for b in node.bases]
        node.keywords = [self.visit(k) for k in node.keywords]
        outer, self.scope = self.scope, None
        node.body = [self.visit(stmt) for stmt in node.body]
        self.scope = outer
        return node

    def visit_FunctionDef(self, node):
        node.decorator_list = [self.visit(d) for d in node.decorator_list]
        self.visit(node.args)
        return self.body(node)

    visit_AsyncFunctionDef = visit_FunctionDef

    def visit_Module(self, node):
        return self.body(node)

    def body(self, node):
        outer, self.scope = self.scope, {}
        node.body = [self.visit(stmt) for stmt in node.body]
        module = isinstance(node, ast.Module)
        prefix = []
        for target, setter in self.scope.items():
            param = self.fresh()
            declaration = "global" if module else "nonlocal"
            external = any(isinstance(s, (ast.Global, ast.Nonlocal)) and target in s.names
                           for s in node.body)
            # Transcrypt hoists 'var' declarations. Never reset parameters or
            # existing bindings, including when a comprehension is empty.
            if not external:
                if module:
                    prefix.extend(ast.parse(f"{target} = None").body)
                else:
                    prefix.extend(ast.parse(f"if False:\n    {target} = None").body)
            prefix.extend(ast.parse(
                f"def {setter}({param}):\n"
                f"    {declaration} {target}\n"
                f"    {target} = {param}\n"
                f"    return {param}\n"
            ).body)
        pos = int(ast.get_docstring(node) is not None)
        while pos < len(node.body) and isinstance(node.body[pos], (ast.Import, ast.ImportFrom)):
            pos += 1
        node.body[pos:pos] = prefix
        self.scope = outer
        return node


def lower_bindings(tree):
    if any(isinstance(n, ast.NamedExpr) for n in ast.walk(tree)):
        _Bindings(tree).visit(tree)
        ast.fix_missing_locations(tree)
        return True
    return False

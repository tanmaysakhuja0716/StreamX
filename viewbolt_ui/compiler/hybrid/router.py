import ast
from pathlib import Path

from ..library_registry import LIBRARY_REGISTRY

BRYTHON_MODULES = {
    name
    for name, info in LIBRARY_REGISTRY.items()
    if info.status == "supported"
    and info.bridge == "brython"
}


BRIDGE = """
def _sx_hybrid_call(module, func_name, args, kwargs):
    __pragma__('js', '{}', 'return globalThis.viewbolt_invoke({module: arguments[0], function: arguments[1]}, arguments[2], arguments[3]);')
"""

class SmartRouter(ast.NodeTransformer):

    def __init__(self, packages=()):
        self.allowed = BRYTHON_MODULES.union(packages)
        self.modules = {}
        self.functions = {}
        self.required = set()

    def visit_Import(self, node):
        remaining = []

        for item in node.names:
            if item.name in self.allowed:
                self.modules[item.asname or item.name] = item.name
                self.required.add(item.name)
            else:
                remaining.append(item)

        if remaining:
            node.names = remaining
            return node

        return None

    def visit_ImportFrom(self, node):
        if node.module not in self.allowed:
            return node

        for item in node.names:
            if item.name == "*":
                raise ValueError("Wildcard imports not supported yet")

            self.functions[item.asname or item.name] = (
                node.module,
                item.name
            )

        self.required.add(node.module)
        return None

    def visit_Call(self, node):
        node = self.generic_visit(node)

        module = None
        function = None

        if isinstance(node.func, ast.Attribute):
            owner = node.func.value

            if isinstance(owner, ast.Name):
                module = self.modules.get(owner.id)
                function = node.func.attr

        elif isinstance(node.func, ast.Name):
            if node.func.id in self.functions:
                module, function = self.functions[node.func.id]

        if module is None:
            return node

        if any(isinstance(arg, ast.Starred) for arg in node.args):
            raise ValueError("Starred arguments not supported yet")

        if any(kw.arg is None for kw in node.keywords):
            raise ValueError("Dynamic keyword arguments not supported yet")

        replacement = ast.Call(
            func=ast.Name(id="_sx_hybrid_call", ctx=ast.Load()),
            args=[
                ast.Constant(module),
                ast.Constant(function),
                ast.List(elts=node.args, ctx=ast.Load()),
                ast.Dict(
                    keys=[ast.Constant(kw.arg) for kw in node.keywords],
                    values=[kw.value for kw in node.keywords]
                )
            ],
            keywords=[]
        )

        return ast.copy_location(replacement, node)




def transform_hybrid_imports(source, packages=()):
    router = SmartRouter(packages)
    tree = router.visit(ast.parse(source))

    if not router.required:
        return source, set()

    index = 0

    if (
        tree.body
        and isinstance(tree.body[0], ast.Expr)
        and isinstance(tree.body[0].value, ast.Constant)
        and isinstance(tree.body[0].value.value, str)
    ):
        index = 1

    while (
        index < len(tree.body)
        and isinstance(tree.body[index], ast.ImportFrom)
        and tree.body[index].module == "__future__"
    ):
        index += 1

    tree.body[index:index] = ast.parse(BRIDGE).body

    ast.fix_missing_locations(tree)

    return ast.unparse(tree) + "\n", router.required

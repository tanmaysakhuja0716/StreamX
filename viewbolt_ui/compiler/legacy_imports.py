import ast

LEGACY_LIBRARIES = {
    "math",
    "random",
    "json",
    "requests",
    "httpx2",
    "requests.exceptions", "requests.auth", "requests.utils",
    "requests.hooks", "requests.structures", "requests.cookies"
}


class LegacyImportTransformer(ast.NodeTransformer):

    def __init__(self, bindings):
        self.bindings = bindings

    def visit_Name(self, node):
        if (
            isinstance(node.ctx, ast.Load)
            and node.id in self.bindings
        ):
            module, member = self.bindings[node.id]
            base = ast.Name(id=module, ctx=ast.Load())
            for attr in member.split(".")[:-1]:
                base = ast.Attribute(value=base, attr=attr, ctx=ast.Load())

            return ast.copy_location(
                ast.Attribute(
                    value=base,
                    attr=member.split(".")[-1],
                    ctx=ast.Load()
                ),
                node
            )

        return node


def normalize_legacy_imports(source):
    tree = ast.parse(source)

    bindings = {}
    aliases = {}
    body = []

    used_names = {
        node.id
        for node in ast.walk(tree)
        if isinstance(node, ast.Name)
    }

    for node in tree.body:

        if (
            not isinstance(node, ast.ImportFrom)
            or node.level
            or node.module not in LEGACY_LIBRARIES
        ):
            body.append(node)
            continue

        module, _, submodule = node.module.partition(".")

        if module not in aliases:
            name = "_sx_legacy_" + module

            while name in used_names:
                name += "_"

            used_names.add(name)
            aliases[module] = name

            body.append(ast.Import(
                names=[
                    ast.alias(
                        name=module,
                        asname=name
                    )
                ]
            ))

        for alias in node.names:

            if alias.name == "*":
                raise ValueError(
                    "ViewBolt: Wildcard library imports "
                    "are not supported"
                )

            name = alias.asname or alias.name

            bindings[name] = (
                aliases[module],
                (submodule + "." if submodule else "") + alias.name
            )

    if not bindings:
        return source

    tree.body = body

    tree = LegacyImportTransformer(bindings).visit(tree)

    ast.fix_missing_locations(tree)

    return ast.unparse(tree) + "\n"

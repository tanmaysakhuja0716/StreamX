import ast

LEGACY_LIBRARIES = {
    "math",
    "random",
    "json",
    "requests"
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

            return ast.copy_location(
                ast.Attribute(
                    value=ast.Name(
                        id=module,
                        ctx=ast.Load()
                    ),
                    attr=member,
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

        module = node.module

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
                    "StreamX: Wildcard library imports "
                    "are not supported"
                )

            name = alias.asname or alias.name

            bindings[name] = (
                aliases[module],
                alias.name
            )

    if not bindings:
        return source

    tree.body = body

    tree = LegacyImportTransformer(bindings).visit(tree)

    ast.fix_missing_locations(tree)

    return ast.unparse(tree) + "\n"

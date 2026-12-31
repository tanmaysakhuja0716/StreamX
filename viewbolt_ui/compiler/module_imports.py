import ast
from pathlib import Path


class RelativeImportResolver(ast.NodeTransformer):

    def __init__(self, package):
        self.package = package

    def visit_ImportFrom(self, node):
        if node.level == 0:
            return node

        if node.level > len(self.package):
            raise ValueError(
                "Relative import beyond top-level package"
            )

        parts = self.package[
            :len(self.package) - node.level + 1
        ]

        if node.module:
            parts = parts + node.module.split(".")

        return ast.copy_location(
            ast.ImportFrom(
                module=".".join(parts),
                names=node.names,
                level=0
            ),
            node
        )


def normalize_module_imports(source, relative_path):
    relative_path = Path(relative_path)

    package = list(relative_path.parent.parts)

    tree = ast.parse(
        source,
        filename=str(relative_path)
    )

    tree = RelativeImportResolver(package).visit(tree)

    ast.fix_missing_locations(tree)

    return ast.unparse(tree) + "\n"

import ast

from .library_registry import LIBRARY_REGISTRY


def is_bridge(name):
    info = LIBRARY_REGISTRY.get(name)

    return (
        info is not None
        and info.status == "supported"
        and info.bridge.startswith("registry:")
    )


class LibraryTransformer(ast.NodeTransformer):

    def visit_Import(self, node):
        result = []

        for alias in node.names:
            if is_bridge(alias.name):
                name = alias.asname or alias.name

                result.extend(ast.parse(
                    f"{name} = "
                    f"_viewbolt_get_library({alias.name!r})"
                ).body)
            else:
                result.append(
                    ast.Import(names=[alias])
                )

        return result

    def visit_ImportFrom(self, node):
        if node.level or not is_bridge(node.module):
            return node

        result = []

        for alias in node.names:
            if alias.name == "*":
                raise ValueError(
                    "ViewBolt: Wildcard library imports "
                    "are not supported"
                )

            name = alias.asname or alias.name

            result.extend(ast.parse(
                f"{name} = "
                f"_viewbolt_get_library({node.module!r})"
                f".{alias.name}"
            ).body)

        return result


def transform_library_imports(source):
    tree = ast.parse(source)

    used = any(
        (
            isinstance(node, ast.Import)
            and any(is_bridge(a.name) for a in node.names)
        )
        or (
            isinstance(node, ast.ImportFrom)
            and not node.level
            and is_bridge(node.module)
        )
        for node in ast.walk(tree)
    )

    if not used:
        return source

    regex_aliases = {
        alias.asname or alias.name
        for node in ast.walk(tree)
        if isinstance(node, ast.Import)
        for alias in node.names
        if alias.name == "re"
    }

    for node in ast.walk(tree):
        if (
            isinstance(node, ast.Attribute)
            and isinstance(node.value, ast.Name)
            and node.value.id in regex_aliases
            and node.attr == "split"
        ):
            node.attr = "regex_split"

    numpy_aliases = {
        alias.asname or alias.name
        for node in ast.walk(tree)
        if isinstance(node, ast.Import)
        for alias in node.names
        if alias.name == "numpy"
    }

    for node in ast.walk(tree):
        if (
            isinstance(node, ast.Attribute)
            and isinstance(node.value, ast.Name)
            and node.value.id in numpy_aliases
            and node.attr == "sort"
        ):
            node.attr = "numpy_sort"

    tree = LibraryTransformer().visit(tree)

    getter = ast.parse(
        "def _viewbolt_get_library(name):\n"
        "    __pragma__('js', '{}', "
        "'return globalThis.__viewbolt_library(arguments[0]);')"
    ).body[0]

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

    tree.body.insert(index, getter)

    ast.fix_missing_locations(tree)

    return ast.unparse(tree) + "\n"

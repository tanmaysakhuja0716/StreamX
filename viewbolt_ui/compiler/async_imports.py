from .legacy_imports import normalize_legacy_imports
import ast


class AsyncExports(dict):

    def __init__(self, names):
        super().__init__(
            (name, set()) for name in names
        )

        self.classes = {
            name: {} for name in names
        }


def imported_async_bindings(tree, exports):
    functions = set()
    modules = {}

    for node in tree.body:
        if isinstance(node, ast.ImportFrom):
            available = exports.get(node.module, set())

            for alias in node.names:
                if alias.name in available:
                    functions.add(alias.asname or alias.name)

        elif isinstance(node, ast.Import):
            for alias in node.names:
                available = exports.get(alias.name, set())

                if available:
                    modules[
                        alias.asname or alias.name
                    ] = available

    return functions, modules


def imported_async_classes(tree, exports):
    classes = {}

    metadata = getattr(exports, "classes", {})

    for node in tree.body:

        if isinstance(node, ast.ImportFrom):

            available = metadata.get(node.module, {})

            for alias in node.names:
                if alias.name in available:
                    name = alias.asname or alias.name

                    classes[name] = set(
                        available[alias.name]
                    )

        elif isinstance(node, ast.Import):

            for alias in node.names:

                available = metadata.get(alias.name, {})
                prefix = alias.asname or alias.name

                for name, methods in available.items():
                    classes[
                        prefix + "." + name
                    ] = set(methods)

    return classes


def request_aliases(tree):
    return {
        alias.asname or alias.name
        for node in tree.body
        if isinstance(node, ast.Import)
        for alias in node.names
        if alias.name in {"requests", "httpx2"}
    }


def discover_async_exports(sources, transformer_class):
    trees = {
        name: ast.parse(normalize_legacy_imports(source))
        for name, source in sources.items()
    }

    exports = AsyncExports(trees)

    while True:

        changed = False

        for name, tree in trees.items():

            functions, modules = imported_async_bindings(
                tree, exports
            )

            transformer = transformer_class(
                request_aliases(tree)
            )

            transformer.async_functions.update(functions)
            transformer.async_modules = modules

            transformer.imported_classes = imported_async_classes(
                tree, exports
            )

            transformer.discover(tree.body)

            discovered = transformer.async_functions

            if not discovered.issubset(exports[name]):
                exports[name].update(discovered)
                changed = True

            for class_name, method in transformer.async_methods:

                if class_name not in transformer.classes:
                    continue

                methods = exports.classes[name].setdefault(
                    class_name, set()
                )

                if method not in methods:
                    methods.add(method)
                    changed = True

            for class_name, methods in (
                transformer.imported_classes.items()
            ):
                if "." in class_name:
                    continue

                existing = exports.classes[name].setdefault(
                    class_name, set()
                )

                if not methods.issubset(existing):
                    existing.update(methods)
                    changed = True

        if not changed:
            return exports

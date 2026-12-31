import ast
from pathlib import Path

from .hybrid.packages import PACKAGES, installed_projects
from .library_registry import get_library_error, LIBRARY_REGISTRY
from .secret_scanner import scan_secrets
from .module_imports import normalize_module_imports


INTERNAL_MODULES = {
    "streamlit",
    "viewbolt",
    "__future__"
}


def validate_application_libraries(
    source, base_dir, entry_file, files, package_names=None
):
    base_dir = Path(base_dir).resolve()
    entry_file = Path(entry_file).resolve()

    modules = {}
    visited = set()
    projects = None

    for path in files:
        path = Path(path).resolve()

        relative = path.relative_to(base_dir)
        parts = list(relative.with_suffix("").parts)

        if parts[-1] == "__init__":
            parts.pop()

        if parts:
            modules[".".join(parts)] = path

    def validate_file(path, content=None):
        path = path.resolve()

        if path in visited:
            return

        visited.add(path)

        # Importing pkg.sub.module also reaches parent package initializers.
        parent = path.relative_to(base_dir).parent
        for depth in range(1, len(parent.parts) + 1):
            init = base_dir.joinpath(*parent.parts[:depth], "__init__.py")
            if init.is_file():
                validate_file(init)

        if content is None:
            content = path.read_text(encoding="utf-8")

        relative = path.relative_to(base_dir)

        scan_secrets(content, relative)

        normalized = normalize_module_imports(
            content, relative
        )

        tree = ast.parse(normalized)

        def validate_import(name, line):
            nonlocal projects
            if not name:
                return

            root = name.split(".")[0]

            if root in INTERNAL_MODULES:
                return

            if name in modules:
                validate_file(modules[name])
                return

            if any(
                module.startswith(name + ".")
                for module in modules
            ):
                return

            if root in PACKAGES and package_names is not None:
                package_names[root] = PACKAGES[root]
            elif (
                package_names is not None
                and (
                    root not in LIBRARY_REGISTRY
                    or LIBRARY_REGISTRY[root].status == "planned"
                )
            ):
                if projects is None:
                    projects = installed_projects()
                candidates = projects.get(root, ())
                if candidates:
                    if len(candidates) != 1:
                        raise ValueError(f"Expected a unique top-level package: {name}")
                    package_names[root] = next(iter(candidates))
                    return
            error = get_library_error(name)

            if error:
                raise ValueError(
                    f"{error} | File: {relative}"
                    f" | Line: {line}"
                )

        for node in ast.walk(tree):
            if isinstance(node, ast.Import):
                for alias in node.names:
                    validate_import(
                        alias.name, node.lineno
                    )

            elif isinstance(node, ast.ImportFrom):
                name = node.module or ""

                validate_import(name, node.lineno)

                for alias in node.names:
                    child = f"{name}.{alias.name}"

                    if child in modules:
                        validate_file(modules[child])

            elif isinstance(node, ast.Call):
                if (
                    isinstance(node.func, ast.Attribute)
                    and node.func.attr == "Page"
                    and node.args
                    and isinstance(
                        node.args[0], ast.Constant
                    )
                    and isinstance(
                        node.args[0].value, str
                    )
                ):
                    page = (
                        base_dir / node.args[0].value
                    ).resolve()

                    if (
                        page.is_relative_to(base_dir)
                        and page.suffix == ".py"
                        and page.is_file()
                    ):
                        validate_file(page)

    validate_file(entry_file, source)
    return sorted(visited)

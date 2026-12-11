import ast
from pathlib import Path

from .library_registry import get_library_error
from .secret_scanner import scan_secrets
from .module_imports import normalize_module_imports


INTERNAL_MODULES = {
    "streamlit",
    "streamx",
    "__future__"
}


def validate_application_libraries(
    source, base_dir, entry_file, files
):
    base_dir = Path(base_dir).resolve()
    entry_file = Path(entry_file).resolve()

    modules = {}
    visited = set()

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

        if content is None:
            content = path.read_text(encoding="utf-8")

        relative = path.relative_to(base_dir)

        scan_secrets(content, relative)

        normalized = normalize_module_imports(
            content, relative
        )

        tree = ast.parse(normalized)

        def validate_import(name, line):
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

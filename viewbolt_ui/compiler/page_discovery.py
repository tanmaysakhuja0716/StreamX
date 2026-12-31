import ast
import re
from pathlib import Path


def page_details(path):
    stem = path.stem

    match = re.match(r"^(\d+)[ _-]*(.*)$", stem)

    if match:
        order = int(match.group(1))
        name = match.group(2) or stem
    else:
        order = float("inf")
        name = stem

    title = re.sub(r"[ _]+", " ", name).strip()
    route = re.sub(r"[ _]+", "_", name).strip("_")

    return order, title, route


def has_explicit_navigation(tree):
    aliases = {"st", "streamlit", "viewbolt"}

    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            for alias in node.names:
                if alias.name in ("streamlit", "viewbolt"):
                    aliases.add(alias.asname or alias.name)

    return any(
        isinstance(node, ast.Call)
        and isinstance(node.func, ast.Attribute)
        and isinstance(node.func.value, ast.Name)
        and node.func.value.id in aliases
        and node.func.attr == "navigation"
        for node in ast.walk(tree)
    )


def discover_pages(source, base_dir, app_file):
    base_dir = Path(base_dir).resolve()
    app_file = Path(app_file).resolve()

    tree = ast.parse(source)

    if has_explicit_navigation(tree):
        return source

    directory = base_dir / "pages"

    if not directory.is_dir():
        return source

    pages = [
        path for path in directory.glob("*.py")
        if path.is_file()
        and not path.name.startswith(("_", "."))
        and path.resolve() != app_file
    ]

    if not pages:
        return source

    pages.sort(
        key=lambda path: (
            page_details(path)[0],
            page_details(path)[1].casefold(),
            path.name
        )
    )

    entries = [app_file] + pages

    lines = [
        "import viewbolt as _sx_auto",
        "_sx_auto_pages = ["
    ]

    routes = set()

    for index, path in enumerate(entries):
        _, title, route = page_details(path)

        if index == 0:
            route = "__viewbolt_home__"

        if route in routes:
            raise ValueError(
                f"Duplicate page URL: {route}"
            )

        routes.add(route)

        relative = path.relative_to(base_dir).as_posix()

        lines.append(
            f"    _sx_auto.Page("
            f"{relative!r}, "
            f"title={title!r}, "
            f"url_path={route!r}, "
            f"default={index == 0}),"
        )

    lines.extend([
        "]",
        "_sx_auto_nav = _sx_auto.navigation(_sx_auto_pages)",
        "_sx_auto_nav.run()"
    ])

    return "\n".join(lines) + "\n"

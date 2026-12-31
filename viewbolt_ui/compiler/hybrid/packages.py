"""Bundle installed pure-Python distributions without executing their code."""
from importlib.metadata import distribution, PackageNotFoundError
from pathlib import Path

PACKAGES = {"roman": "roman", "humanize": "humanize", "webcolors": "webcolors"}


def installed_projects():
    """Map import roots to distributions using wheel manifests only."""
    from importlib.metadata import distributions
    import sys
    result = {}
    standard = getattr(sys, "stdlib_module_names", sys.builtin_module_names)
    for dist in distributions():
        project = dist.metadata.get("Name")
        if not project:
            continue
        for item in dist.files or ():
            if item.suffix != ".py" or len(item.parts) > 2:
                continue
            if len(item.parts) == 2 and item.name != "__init__.py":
                continue
            root = item.with_suffix("").parts[0]
            if root.isidentifier() and root not in standard:
                result.setdefault(root, set()).add(project)
    return result


def check_native_extensions(dist, project):
    native_suffixes = {".so", ".dll", ".pyd", ".dylib"}

    if any(
        item.suffix.lower() in native_suffixes
        for item in dist.files or ()
    ):
        raise ValueError(
            f"Native extension unsupported in browser: {project}"
        )


def bundle_packages(names):
    vfs, versions, notices = {}, {}, {}
    names = resolve_dependencies(names)
    for name in sorted(names):
        project = names[name] if isinstance(names, dict) else PACKAGES[name]
        try:
            dist = distribution(project)
        except PackageNotFoundError:
            raise ValueError(f"Install {project} with python -m pip install {project}") from None

        versions[name] = dist.version
        files = {
            Path(dist.locate_file(f)).resolve()
            for f in dist.files or ()
            if f.suffix.lower() in {".bin", ".txt", ".json"}
            and not f.is_absolute()
            and ".." not in f.parts
        }
        root = Path(dist.locate_file(name)).resolve()
        for item in dist.files or ():
            if item.is_absolute() or ".." in item.parts:
                continue
            if item.parts[0].endswith(".dist-info") and item.name.lower().startswith(("license","licence","copying")):
                notices[str(item)] = item.read_text()
            if str(item) == name + ".py":
                path = Path(dist.locate_file(item)).resolve()
                if path.parent != root.parent or path.name != item.name:
                    raise ValueError(f"Invalid module path: {item}")
                vfs[name] = [".py", path.read_text(encoding="utf-8"), []]
                continue
            if item.parts[0] != name or item.suffix != ".py":
                continue
            path = Path(dist.locate_file(item)).resolve()
            if not path.is_relative_to(root):
                raise ValueError(f"Invalid package path: {item}")
            parts = item.with_suffix("").parts
            package = parts[-1] == "__init__"
            key = ".".join(parts[:-1] if package else parts)
            source = embed_data(
                path.read_text(encoding="utf-8"),
                path,
                files
            )

            source = embed_importlib_resources(
                source, root, name, files
            )


            if key == "soupsieve.css_parser":
                source = normalize_regex_fstrings(source)


            # Runtime ABC compatibility
            if key == "soupsieve.css_match":

                source = source.replace(
                    "isinstance(value, Sequence)",
                    "(isinstance(value, type([])) or isinstance(value, type(())))"
                )

                source = source.replace(
                    "isinstance(v, Sequence)",
                    "(isinstance(v, type([])) or isinstance(v, type(())))"
                )

                source = source.replace(
                    "isinstance(v, (str, bytes))",
                    "(isinstance(v, str) or isinstance(v, bytes))"
                )

                print("ViewBolt: SoupSieve runtime fix applied")

            if key == "soupsieve.css_types":
                source = source.replace(
                    "from typing import Any, Iterator, Hashable, Pattern, Iterable, Mapping",
                    "from typing import Any, Iterator, Pattern, Iterable, Mapping" + chr(10) +
                    "from collections.abc import Hashable"
                )


            source = normalize_dynamic_imports(
                source, key, package
            )

            from .package_compat import embed_package_reads
            source = embed_package_reads(source, path, root, files)
            vfs[key] = [".py", source, []] + ([1] if package else [])
        if name not in vfs:
            raise ValueError(f"Missing package sources for {name}")
    return {"versions": versions, "vfs": vfs, "licenses": notices}


def resolve_dependencies(names):
    if not names:
        return {}

    from packaging.requirements import Requirement
    from packaging.utils import canonicalize_name as norm
    from ..library_registry import LIBRARY_REGISTRY

    roots = dict(names)
    pending = list(roots.values())
    seen = set()

    while pending:
        project = pending.pop()

        if norm(project) in seen:
            continue

        seen.add(norm(project))

        dist = distribution(project)
        check_native_extensions(dist, project)

        for raw in dist.requires or ():
            req = Requirement(raw)

            if req.marker and not req.marker.evaluate({"extra": ""}):
                continue

            if req.extras or req.url:
                raise ValueError(f"Review dependency: {raw}")

            dep = distribution(req.name)
            check_native_extensions(dep, req.name)

            if not req.specifier.contains(dep.version, prereleases=True):
                raise ValueError(
                    f"{project} needs {raw}, found {dep.version}"
                )

            for path in dep.files or ():
                if path.suffix != ".py":
                    continue

                if len(path.parts) == 1 or (
                    len(path.parts) == 2
                    and path.name == "__init__.py"
                ):
                    root = path.with_suffix("").parts[0]

                    if not root.isidentifier() or root in {"tests", "test"}:
                        continue

                    if root in LIBRARY_REGISTRY and root not in PACKAGES:
                        raise ValueError(f"Reserved dependency: {root}")

                    if norm(roots.setdefault(root, req.name)) != norm(req.name):
                        raise ValueError(f"Conflicting import: {root}")

            if not any(norm(x) == norm(req.name) for x in roots.values()):
                raise ValueError(f"No Python sources for {req.name}")

            pending.append(req.name)

    return roots


def embed_data(source, path, files):
    import ast
    import base64

    if "pkgutil.get_data" not in source:
        return source

    tree = ast.parse(source)
    changed = False

    for call in ast.walk(tree):

        if not isinstance(call, ast.Call):
            continue

        if len(call.args) != 2 or call.keywords:
            continue

        if ast.unparse(call.func) != "pkgutil.get_data":
            continue

        pkg, arg = call.args

        if ast.unparse(pkg) != "__name__":
            continue

        if not isinstance(arg, ast.Constant):
            continue

        if not isinstance(arg.value, str):
            continue

        file = (path.parent / arg.value).resolve()

        if file.suffix.lower() not in {".bin", ".txt", ".json"}:
            continue

        if not file.is_relative_to(path.parent) or file not in files:
            raise ValueError(
                f"Invalid package resource: {arg.value}"
            )

        if file.stat().st_size > 2 * 1024 * 1024:
            raise ValueError(
                f"Resource exceeds 2 MiB: {file.name}"
            )

        data = base64.b64encode(
            file.read_bytes()
        ).decode("ascii")

        call.func = ast.parse(
            "__import__('base64').b64decode",
            mode="eval"
        ).body

        call.args = [ast.Constant(data)]
        changed = True

    return (
        ast.unparse(ast.fix_missing_locations(tree))
        if changed else source
    )


def embed_importlib_resources(source, root, name, files):
    import ast
    import base64

    if "importlib.resources" not in source:
        return source

    tree = ast.parse(source)
    resources = {}

    class ResourceTransformer(ast.NodeTransformer):

        def visit_Call(self, node):
            node = self.generic_visit(node)

            func = ast.unparse(node.func)
            package = None
            filename = None
            mode = None

            if (
                func == "importlib.resources.open_binary"
                and len(node.args) == 2
            ):
                package, filename = node.args
                mode = "rb"

            elif (
                isinstance(node.func, ast.Attribute)
                and node.func.attr in ("open", "read_bytes", "read_text")
            ):
                join = node.func.value

                if not isinstance(join, ast.Call):
                    return node

                if not isinstance(join.func, ast.Attribute):
                    return node

                if join.func.attr != "joinpath" or len(join.args) != 1:
                    return node

                base = join.func.value

                if not isinstance(base, ast.Call):
                    return node

                if ast.unparse(base.func) != "importlib.resources.files":
                    return node

                if len(base.args) != 1:
                    return node

                package = base.args[0]
                filename = join.args[0]

                if node.func.attr == "read_bytes":
                    mode = "bytes"
                elif node.func.attr == "read_text":
                    mode = "text"
                elif node.args and isinstance(node.args[0], ast.Constant):
                    mode = node.args[0].value
                else:
                    mode = "r"

            if not isinstance(package, ast.Constant):
                return node

            if not isinstance(package.value, str):
                return node

            pkg = package.value

            if pkg != name and not pkg.startswith(name + "."):
                return node

            if mode not in ("rb", "r", "bytes", "text"):
                return node

            if node.keywords:
                return node

            folder = root.joinpath(*pkg.split(".")[1:]).resolve()

            if not folder.is_relative_to(root):
                raise ValueError("Invalid resource directory")

            for file in sorted(files):

                if file.parent != folder or not file.is_file():
                    continue

                if file.stat().st_size > 2 * 1024 * 1024:
                    continue

                key = pkg + "/" + file.name

                if key not in resources:
                    resources[key] = base64.b64encode(
                        file.read_bytes()
                    ).decode("ascii")

            return ast.copy_location(
                ast.Call(
                    func=ast.Name(
                        id="_sx_open_resource",
                        ctx=ast.Load()
                    ),
                    args=[
                        ast.Constant(pkg),
                        filename,
                        ast.Constant(mode)
                    ],
                    keywords=[]
                ),
                node
            )

    tree = ResourceTransformer().visit(tree)

    if not resources:
        return source

    helper = """
import io as _sx_io
import base64 as _sx_base64

_sx_resources = RESOURCE_DATA

def _sx_open_resource(package, filename, mode):
    key = package + "/" + filename

    if key not in _sx_resources:
        raise FileNotFoundError(key)

    data = _sx_base64.b64decode(_sx_resources[key])

    if mode == "bytes":
        return data

    if mode == "text":
        return data.decode("utf-8")

    if mode == "rb":
        return _sx_io.BytesIO(data)

    return _sx_io.StringIO(data.decode("utf-8"))
"""

    helper = helper.replace("RESOURCE_DATA", repr(resources))

    index = 0

    if tree.body and isinstance(tree.body[0], ast.Expr):
        if isinstance(tree.body[0].value, ast.Constant):
            index = 1

    while (
        index < len(tree.body)
        and isinstance(tree.body[index], ast.ImportFrom)
        and tree.body[index].module == "__future__"
    ):
        index += 1

    tree.body[index:index] = ast.parse(helper).body

    return ast.unparse(ast.fix_missing_locations(tree))


def normalize_regex_fstrings(source):
    import ast

    tree = ast.parse(source)
    count = 0

    def convert(node):
        nonlocal count

        if not isinstance(node, ast.JoinedStr):
            return node

        parts = []

        for item in node.values:
            if isinstance(item, ast.Constant):
                parts.append(item)

            elif isinstance(item, ast.FormattedValue):
                if (
                    item.conversion != -1
                    or item.format_spec is not None
                    or not isinstance(item.value, ast.Name)
                ):
                    return node

                parts.append(
                    ast.Call(
                        func=ast.Name(id="str", ctx=ast.Load()),
                        args=[item.value],
                        keywords=[]
                    )
                )
            else:
                return node

        if not parts:
            return node

        result = ast.Constant("")

        for part in parts:
            result = ast.BinOp(
                left=result,
                op=ast.Add(),
                right=part
            )

        count += 1
        return ast.copy_location(result, node)

    for statement in tree.body:
        if isinstance(statement, ast.Assign):
            statement.value = convert(statement.value)

    print(f"ViewBolt: Normalized {count} regex f-strings")

    return ast.unparse(ast.fix_missing_locations(tree))


def normalize_dynamic_imports(source, module_name, is_package):
    import ast

    if "__import__(" not in source:
        return source

    package_name = (
        module_name if is_package
        else module_name.rpartition(".")[0]
    )

    if not package_name:
        return source

    tree = ast.parse(source)
    changed = 0

    for node in ast.walk(tree):

        if not isinstance(node, ast.Call):
            continue

        if not isinstance(node.func, ast.Name):
            continue

        if node.func.id != "__import__" or not node.args:
            continue

        keywords = {
            item.arg: item for item in node.keywords
        }

        if "level" not in keywords:
            continue

        level_node = keywords["level"].value

        if not isinstance(level_node, ast.Constant):
            continue

        level = level_node.value

        if not isinstance(level, int) or level < 1:
            continue

        fromlist = keywords.get("fromlist")

        if fromlist is None:
            continue

        if not isinstance(fromlist.value, (ast.List, ast.Tuple)):
            continue

        if not fromlist.value.elts:
            continue

        parts = package_name.split(".")

        if level > len(parts):
            continue

        prefix = ".".join(
            parts[:len(parts) - level + 1]
        )

        node.args[0] = ast.BinOp(
            left=ast.Constant(prefix + "."),
            op=ast.Add(),
            right=node.args[0]
        )

        keywords["level"].value = ast.Constant(0)

        changed += 1

    if changed:
        print(
            f"ViewBolt: Dynamic imports normalized "
            f"in {module_name}: {changed}"
        )

        return ast.unparse(
            ast.fix_missing_locations(tree)
        )

    return source

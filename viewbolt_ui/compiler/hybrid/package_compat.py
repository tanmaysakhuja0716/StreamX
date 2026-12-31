"""Conservative source rewrites for manifest-backed hybrid packages."""
import ast
import base64
from collections import Counter
from pathlib import Path


def _bindings(tree):
    # Deliberately skip ambiguous names, including nested argument shadowing.
    for node in ast.walk(tree):
        if isinstance(node, ast.Name) and not isinstance(node.ctx, ast.Load):
            yield node.id
        elif isinstance(node, ast.arg):
            yield node.arg
        elif isinstance(node, ast.alias):
            yield node.asname or node.name.split(".")[0]
        elif isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)):
            yield node.name
        elif isinstance(node, ast.ExceptHandler) and node.name:
            yield node.name
        elif type(node).__name__ in {"MatchAs", "MatchStar"} and node.name:
            yield node.name


def _export_shadows(record, member):
    # A package may expose an object with the same name as a child module.
    try:
        tree = ast.parse(record[1])
    except (SyntaxError, TypeError, IndexError):
        return True
    for stmt in tree.body:
        if isinstance(stmt, ast.ImportFrom) and stmt.level == 1 and not stmt.module:
            if any(a.name == member and (a.asname or a.name) == member for a in stmt.names):
                continue
        if isinstance(stmt, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)):
            if stmt.name == member:
                return True
        elif member in _bindings(stmt):
            return True
    return False


def normalize_submodule_calls(source, vfs):
    """Turn unambiguous from-package module calls into direct function imports."""
    if not vfs or "from" not in source:
        return source
    tree = ast.parse(source)
    bindings = Counter(_bindings(tree))
    used = set(bindings)
    uses = {}
    parents = {}
    for node in ast.walk(tree):
        for child in ast.iter_child_nodes(node):
            parents[child] = node
        if isinstance(node, ast.Name):
            used.add(node.id)
            if isinstance(node.ctx, ast.Load):
                uses.setdefault(node.id, []).append(node)
    result = []
    changed = False
    serial = 0
    for stmt in tree.body:
        if not (isinstance(stmt, ast.ImportFrom) and not stmt.level and stmt.module in vfs):
            result.append(stmt)
            continue
        keep, imports = [], []
        for item in stmt.names:
            name = item.asname or item.name
            module = stmt.module + "." + item.name
            refs = uses.get(name, ())
            if (module not in vfs or not refs or bindings[name] != 1
                    or _export_shadows(vfs[stmt.module], item.name)):
                keep.append(item)
                continue
            calls = []
            for ref in refs:
                attr = parents[ref]
                call = parents.get(attr)
                if not (isinstance(attr, ast.Attribute) and isinstance(call, ast.Call)
                        and call.func is attr and not attr.attr.startswith("_")
                        and ref.lineno >= stmt.lineno):
                    break
                calls.append(call)
            if len(calls) != len(refs):
                keep.append(item)
                continue
            aliases = {}
            for call in calls:
                member = call.func.attr
                if member not in aliases:
                    while True:
                        serial += 1
                        alias = f"sxsubcall{serial}"
                        if alias not in used:
                            break
                    used.add(alias)
                    aliases[member] = alias
                call.func = ast.copy_location(ast.Name(id=aliases[member], ctx=ast.Load()), call.func)
            imports.append(ast.ImportFrom(module=module, level=0, names=[
                ast.alias(name=member, asname=alias) for member, alias in aliases.items()
            ]))
            changed = True
        if keep:
            stmt.names = keep
            result.append(stmt)
        result.extend(imports)
    if not changed:
        return source
    tree.body = result
    return ast.unparse(ast.fix_missing_locations(tree)) + "\n"


def _static_path(node, values, aliases):
    """Resolve a small set of path expressions without running package code."""
    if isinstance(node, ast.Name):
        return values.get(node.id)
    if isinstance(node, ast.Constant) and isinstance(node.value, str):
        if any(ch in node.value for ch in ("\x00", "\\", ":")):
            return None
        p = Path(node.value)
        return None if p.is_absolute() or ".." in p.parts else p
    if isinstance(node, ast.Subscript) and isinstance(node.value, ast.Call):
        call = node.value
        if (ast.unparse(call.func) in {"os.path.split", "path.split"}
                and len(call.args) == 1 and not call.keywords
                and isinstance(node.slice, ast.Constant) and node.slice.value == 0):
            p = _static_path(call.args[0], values, aliases)
            return p.parent if p is not None else None
    if isinstance(node, ast.Attribute) and node.attr == "parent":
        p = _static_path(node.value, values, aliases)
        return p.parent if p is not None else None
    if isinstance(node, ast.BinOp) and isinstance(node.op, ast.Div):
        left = _static_path(node.left, values, aliases)
        right = _static_path(node.right, values, aliases)
        if left is not None and right is not None and not right.is_absolute():
            return left / right
    if isinstance(node, ast.Call) and not node.keywords:
        args = [_static_path(a, values, aliases) for a in node.args]
        if None in args:
            return None
        head, dot, tail = ast.unparse(node.func).partition(".")
        name = aliases.get(head, head) + dot + tail
        if len(args) == 1:
            if name in {"pathlib.Path", "os.path.abspath", "os.path.realpath", "str"}:
                return args[0]
            if name == "os.path.dirname":
                return args[0].parent
        if name == "pathlib.Path" and args and not any(p.is_absolute() for p in args[1:]):
            return args[0].joinpath(*args[1:])
        if name == "os.path.join" and args and not any(p.is_absolute() for p in args[1:]):
            return args[0].joinpath(*args[1:])
        if isinstance(node.func, ast.Attribute):
            base = _static_path(node.func.value, values, aliases)
            if base is None or any(a.is_absolute() for a in args):
                return None
            if node.func.attr in {"absolute", "resolve"} and not args:
                return base
            if node.func.attr == "joinpath":
                return base.joinpath(*args)
            if node.func.attr == "with_name" and len(args)==1 and len(args[0].parts)==1:
                return base.with_name(args[0].name)
    return None


def _read_options(args, keywords):
    if len(args)>1:
        return None
    options = dict(mode=args[0]) if args else {}
    for arg in keywords:
        if arg.arg not in {"mode", "encoding"} or arg.arg in options:
            return None
        options[arg.arg] = arg.value
    if any(not isinstance(n, ast.Constant) for n in options.values()):
        return None
    opts = {k:n.value for k,n in options.items()}
    mode = opts.get("mode", "r")
    enc = opts.get("encoding")
    if mode in ("rb", "br") and enc is None:
        return "binary"
    if mode in ("r", "rt", "tr") and (enc is None or
            isinstance(enc,str) and enc.lower() in ("utf8","utf-8","utf-8-sig","ascii")):
        return enc or "utf-8"
    return None


def embed_package_reads(source, path, root, files):
    """Inline only static reads under this package recorded in its distribution."""
    if "open" not in source or not files:
        return source
    try:
        tree = ast.parse(source)
    except SyntaxError:
        return source
    counts = Counter(_bindings(tree))
    aliases = {}
    if counts["__import__"]:
        return source
    values = {"__file__":path} if not counts["__file__"] else {}
    for stmt in tree.body:
        if isinstance(stmt, (ast.Import, ast.ImportFrom)):
            for item in stmt.names:
                key = item.asname or item.name.split(".")[0]
                if counts[key] != 1:
                    continue
                if isinstance(stmt, ast.ImportFrom):
                    aliases[key] = (stmt.module or "") + "." + item.name
                else:
                    aliases[key] = item.name if item.asname else key
        if isinstance(stmt, ast.Assign) and len(stmt.targets)==1:
            target=stmt.targets[0]
        elif isinstance(stmt, ast.AnnAssign) and stmt.value is not None:
            target=stmt.target
        else:
            continue
        if isinstance(target, ast.Name) and counts[target.id] == 1:
            p = _static_path(stmt.value, values, aliases)
            if p is not None:
                values[target.id] = p

    # Replace only the call's UTF-8 byte range, preserving other syntax and comments.
    raw=source.encode("utf-8")
    starts=[0]
    for line in raw.split(b"\n"):
        starts.append(starts[-1]+len(line)+1)
    edits=[]
    for call in ast.walk(tree):
        if not isinstance(call, ast.Call):
            continue
        f=call.func
        if isinstance(f,ast.Name) and f.id=="open" and not counts["open"] and call.args:
            expr, args=call.args[0],call.args[1:]
        elif isinstance(f,ast.Attribute) and f.attr=="open":
            expr, args=f.value,call.args
        else:
            continue
        enc=_read_options(args,call.keywords)
        if enc is None:
            continue
        candidate=_static_path(expr,values,aliases)
        if candidate is None or candidate.suffix.lower() not in {".json",".txt",".bin"}:
            continue
        if not candidate.is_absolute():
            candidate=path.parent/candidate
        if not candidate.is_relative_to(root) or candidate.resolve()!=candidate:
            continue
        if candidate not in files or not candidate.is_file():
            continue
        with candidate.open("rb") as handle:
            data=handle.read(2*1024*1024+1)
        if len(data)>2*1024*1024:
            raise ValueError(f"Package resource exceeds 2 MiB: {candidate.name}")
        if enc=="binary":
            encoded=base64.b64encode(data).decode("ascii")
            replacement=f"__import__('io').BytesIO(__import__('base64').b64decode({encoded!r}))"
        else:
            text=data.decode(enc).replace("\r\n","\n").replace("\r","\n")
            replacement=f"__import__('io').StringIO({ascii(text)})"
        begin=starts[call.lineno-1]+call.col_offset
        end=starts[call.end_lineno-1]+call.end_col_offset
        edits.append((begin,end,replacement.encode("utf-8")))
    if not edits:
        return source
    for begin,end,replacement in sorted(edits,reverse=True):
        raw=raw[:begin]+replacement+raw[end:]
    rewritten=raw.decode("utf-8")
    ast.parse(rewritten)
    return rewritten

"""Static checks for scalar control flow. No imports or user code are executed."""
import ast

OPERATORS = (ast.Add, ast.Sub, ast.Mult, ast.Div, ast.FloorDiv, ast.Mod, ast.Pow)
COMPARISONS = (ast.Eq, ast.NotEq, ast.Lt, ast.LtE, ast.Gt, ast.GtE)


class Unsupported(Exception):
    pass


SCALAR_CALLS = frozenset({"min", "max", "abs", "round"})


def scalar_signature(name, size):
    if name in ("min", "max"):
        return size >= 2
    return (name == "abs" and size == 1) or (name == "round" and size in (1, 2))


def check_expression(node, helpers=None):
    """Validate effects and supported syntax. Beniget supplies all graph edges."""
    def check(nodes):
        for child in nodes:
            check_expression(child, helpers)

    if isinstance(node, ast.Constant) and isinstance(node.value, (int, float, str, type(None))):
        return
    if isinstance(node, ast.Name):
        return
    if isinstance(node, ast.UnaryOp) and isinstance(node.op, (ast.UAdd, ast.USub, ast.Not)):
        return check_expression(node.operand, helpers)
    if isinstance(node, ast.BinOp) and isinstance(node.op, OPERATORS):
        return check((node.left, node.right))
    if isinstance(node, ast.Subscript) and isinstance(node.ctx, ast.Load):
        table = node.value
        if isinstance(table, ast.List):
            return check([*table.elts, node.slice])
        if isinstance(table, ast.Dict) and all(
                isinstance(k, ast.Constant) and type(k.value) is str
                and k.value not in ("__proto__", "constructor", "prototype") for k in table.keys):
            return check([*table.values, node.slice])
    # Unset controls such as feedback can return None. Zero is a valid rating.
    if (isinstance(node, ast.Compare) and len(node.ops) == 1
            and isinstance(node.ops[0], (ast.Is, ast.IsNot))
            and isinstance(node.comparators[0], ast.Constant)
            and node.comparators[0].value is None):
        return check_expression(node.left, helpers)
    if isinstance(node, ast.Compare) and all(isinstance(op, COMPARISONS) for op in node.ops):
        return check([node.left, *node.comparators])
    if isinstance(node, ast.BoolOp):
        return check(node.values)
    if isinstance(node, ast.IfExp):
        return check((node.test, node.body, node.orelse))
    if isinstance(node, ast.JoinedStr):
        return check(part for part in node.values if isinstance(part, ast.FormattedValue))
    if isinstance(node, ast.FormattedValue):
        return check([node.value] + ([node.format_spec] if node.format_spec else []))
    if isinstance(node, ast.Call) and isinstance(node.func, ast.Name):
        name = node.func.id
        if (helpers is not None and name not in helpers and not node.keywords
                and scalar_signature(name, len(node.args))):
            return check(node.args)
        if not helpers or name not in helpers:
            raise Unsupported("untracked call " + name)
        if node.keywords or len(node.args) != len(helpers[name].args.args):
            raise Unsupported("unsupported arguments for " + name)
        return check(node.args)
    raise Unsupported("untracked expression " + type(node).__name__)


def validate_helper(fn, helpers, captures=()):
    """Use definite assignment within a helper. A local store hides any capture."""
    args = fn.args
    params = {arg.arg for arg in args.args}
    if (fn.decorator_list or fn.returns or getattr(fn, "type_params", ())
            or args.vararg or args.kwarg or args.defaults or args.kwonlyargs
            or args.posonlyargs or any(a.annotation for a in args.args)
            or len(params) != len(args.args)):
        raise Unsupported("helper needs plain positional parameters")
    reserved = set(helpers) | {fn.name, "range", "__pragma__"}
    locals_ = {n.id for n in ast.walk(fn) if isinstance(n, ast.Name)
               and isinstance(n.ctx, ast.Store)}
    if (locals_ | params) & reserved:
        raise Unsupported("helper shadows a callable")

    calls = {n.func.id for n in ast.walk(fn)
             if isinstance(n, ast.Call) and isinstance(n.func, ast.Name)}
    if (locals_ | params) & SCALAR_CALLS & calls:
        raise Unsupported("helper shadows a builtin")

    def local_names(expr):
        return {n.id for n in ast.walk(expr) if isinstance(n, ast.Name)}

    external = set(captures) - locals_

    def verify(expr, defined):
        check_expression(expr, helpers)
        callees = {id(n.func) for n in ast.walk(expr) if isinstance(n, ast.Call)}
        unknown = {n.id for n in ast.walk(expr)
                   if isinstance(n, ast.Name) and id(n) not in callees} - defined - external
        if unknown:
            raise Unsupported("nonlocal or uninitialized name " + sorted(unknown)[0])

    def walk(body, defined):
        # None means the block always returns. A for loop may run zero times.
        defined = set(defined)
        for stmt in body:
            if defined is None:
                raise Unsupported("unreachable helper statement")
            if isinstance(stmt, ast.Return) and stmt.value is not None:
                verify(stmt.value, defined)
                defined = None
            elif (isinstance(stmt, ast.Assign) and len(stmt.targets) == 1
                  and isinstance(stmt.targets[0], ast.Name)):
                verify(stmt.value, defined)
                defined.add(stmt.targets[0].id)
            elif (isinstance(stmt, ast.AugAssign) and isinstance(stmt.target, ast.Name)
                  and isinstance(stmt.op, OPERATORS)):
                verify(stmt.target, defined)
                verify(stmt.value, defined)
            elif isinstance(stmt, ast.If):
                verify(stmt.test, defined)
                left = walk(stmt.body, defined)
                right = walk(stmt.orelse, defined)
                if left is None or right is None:
                    defined = right if left is None else left
                else:
                    defined = left & right
            elif isinstance(stmt, ast.For):
                it = stmt.iter
                if not (isinstance(stmt.target, ast.Name) and isinstance(it, ast.Call)
                        and isinstance(it.func, ast.Name) and it.func.id == "range"
                        and 1 <= len(it.args) <= 2 and not it.keywords and not stmt.orelse):
                    raise Unsupported("helper loop requires range(stop) or range(start, stop)")
                for arg in it.args:
                    verify(arg, defined)
                # Transcrypt can optimize range into a JS for loop. Keep its
                # counter local to this loop and its bounds invariant.
                stores = {n.id for child in stmt.body for n in ast.walk(child)
                          if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Store)}
                bounds = set().union(*(local_names(arg) for arg in it.args))
                counter = stmt.target.id
                if counter in defined or counter in stores or stores & bounds:
                    raise Unsupported("loop mutates its counter or range bounds")
                walk(stmt.body, defined | {counter})
            elif not isinstance(stmt, ast.Pass):
                raise Unsupported("unsupported helper statement " + type(stmt).__name__)
        return defined

    body = fn.body[1:] if ast.get_docstring(fn, clean=False) is not None else fn.body
    if walk(body, params) is not None:
        raise Unsupported("helper must return a value on every path")


def branch_assignment(stmt):
    """Lower an exhaustive if/elif/else assigning one name to a lazy expression."""
    if not isinstance(stmt, ast.If):
        return stmt

    def branch(body):
        if len(body) != 1:
            return None
        item = body[0]
        if (isinstance(item, ast.Assign) and len(item.targets) == 1
                and isinstance(item.targets[0], ast.Name)):
            return item.targets[0], item.value
        if isinstance(item, ast.If):
            left, right = branch(item.body), branch(item.orelse)
            if left and right and left[0].id == right[0].id:
                return left[0], ast.copy_location(ast.IfExp(item.test, left[1], right[1]), item)
        return None

    pair = branch([stmt])
    if pair is None:
        return stmt
    return ast.copy_location(ast.Assign(targets=[pair[0]], value=pair[1]), stmt)

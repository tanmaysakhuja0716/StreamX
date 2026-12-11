import ast


class ExceptionTransformer(ast.NodeTransformer):

    OPERATORS = {
        ast.Add: "_sx_checked_add",
        ast.Div: "_sx_checked_div",
        ast.FloorDiv: "_sx_checked_floor",
        ast.Mod: "_sx_checked_mod"
    }

    def __init__(self):
        self.used = set()

    def visit_BinOp(self, node):
        node = self.generic_visit(node)

        helper = self.OPERATORS.get(type(node.op))

        if helper is None:
            return node

        self.used.add(helper)

        return ast.copy_location(
            ast.Call(
                func=ast.Name(
                    id=helper,
                    ctx=ast.Load()
                ),
                args=[node.left, node.right],
                keywords=[]
            ),
            node
        )


    def visit_Compare(self, node):
        node = self.generic_visit(node)

        if len(node.ops) != 1:
            return node

        op = node.ops[0]

        if not isinstance(op, (ast.Eq, ast.NotEq)):
            return node

        self.used.add("_sx_deep_equal")

        result = ast.Call(
            func=ast.Name(
                id="_sx_deep_equal",
                ctx=ast.Load()
            ),
            args=[node.left, node.comparators[0]],
            keywords=[]
        )

        if isinstance(op, ast.NotEq):
            result = ast.UnaryOp(
                op=ast.Not(),
                operand=result
            )

        return ast.copy_location(result, node)


    def visit_Subscript(self, node):
        node = self.generic_visit(node)

        if not isinstance(node.ctx, ast.Load):
            return node

        if isinstance(node.slice, (ast.Slice, ast.Tuple)):
            return node

        self.used.add("_sx_checked_getitem")

        return ast.copy_location(
            ast.Call(
                func=ast.Name(
                    id="_sx_checked_getitem",
                    ctx=ast.Load()
                ),
                args=[node.value, node.slice],
                keywords=[]
            ),
            node
        )


HELPERS = '''
class ZeroDivisionError(Exception):
    pass

def _sx_deep_equal(a, b):
    if a is b:
        return True

    if isinstance(a, dict) or isinstance(b, dict):
        if not isinstance(a, dict) or not isinstance(b, dict):
            return False

        if len(a) != len(b):
            return False

        missing = []

        for key in a.keys():
            value = b.get(key, missing)

            if value is missing:
                return False

            if not _sx_deep_equal(a.get(key), value):
                return False

        return True

    if isinstance(a, (list, tuple)) or isinstance(b, (list, tuple)):
        if type(a) is not type(b):
            return False

        if len(a) != len(b):
            return False

        for i in range(len(a)):
            if not _sx_deep_equal(a[i], b[i]):
                return False

        return True

    return a == b


def _sx_checked_add(a, b):
    if isinstance(a, str):
        if not isinstance(b, str):
            raise TypeError("can only concatenate str to str")

    elif isinstance(b, str):
        if isinstance(a, (int, float, bool, list, tuple, dict)):
            raise TypeError("unsupported operand types for +")

    if isinstance(a, (int, float, bool)):
        if isinstance(b, (list, tuple, dict)):
            raise TypeError("unsupported operand types for +")

    return a + b

def _sx_checked_getitem(container, key):
    if isinstance(container, dict):
        missing = []
        value = container.get(key, missing)

        if value is missing:
            raise KeyError(key)

        return value

    return container[key]

def _sx_checked_div(a, b):
    if isinstance(b, (int, float)) and b == 0:
        raise ZeroDivisionError("division by zero")
    return a / b

def _sx_checked_floor(a, b):
    if isinstance(b, (int, float)) and b == 0:
        raise ZeroDivisionError("integer division by zero")
    return a // b

def _sx_checked_mod(a, b):
    if isinstance(a, str):
        return a % b

    if isinstance(b, (int, float)) and b == 0:
        raise ZeroDivisionError("modulo by zero")
    return a % b
'''


def transform_exception_operations(source):
    tree = ast.parse(source)

    transformer = ExceptionTransformer()
    tree = transformer.visit(tree)

    if not transformer.used:
        return source

    helpers = ast.parse(HELPERS).body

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

    tree.body[index:index] = helpers

    ast.fix_missing_locations(tree)

    return ast.unparse(tree) + "\n"

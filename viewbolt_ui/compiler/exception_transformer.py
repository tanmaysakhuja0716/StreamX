import ast


class ExceptionTransformer(ast.NodeTransformer):

    OPERATORS = {
        ast.Add: "_sx_checked_add",
        ast.Sub: "_sx_checked_sub",
        ast.Mult: "_sx_checked_mul",
        ast.Pow: "_sx_checked_pow",
        ast.Div: "_sx_checked_div",
        ast.FloorDiv: "_sx_checked_floor",
        ast.BitAnd: "_sx_checked_and",
        ast.Mod: "_sx_checked_mod"
    }

    def __init__(self):
        self.used = set()
        self.shadowed = set()



    def visit_AugAssign(self, node):

        operators = {
            ast.Add: "_sx_aug_add",
            ast.Sub: "_sx_aug_sub",
            ast.Mult: "_sx_aug_mul",
            ast.Div: "_sx_aug_div",
            ast.FloorDiv: "_sx_aug_floor",
            ast.Mod: "_sx_aug_mod",
            ast.Pow: "_sx_aug_pow"
        }

        helper = operators.get(type(node.op))

        if helper is None:
            return self.generic_visit(node)

        target = node.target

        if isinstance(target, ast.Subscript):
            if isinstance(target.slice, (ast.Slice, ast.Tuple)):
                return self.generic_visit(node)

        if not isinstance(
            target,
            (ast.Name, ast.Attribute, ast.Subscript)
        ):
            return self.generic_visit(node)

        self.used.add(helper)

        self._sx_aug_counter = getattr(
            self, "_sx_aug_counter", 0
        ) + 1

        suffix = str(self._sx_aug_counter)
        statements = []

        def load(name):
            return ast.Name(id=name, ctx=ast.Load())

        def temporary(name, value):
            statements.append(
                ast.copy_location(
                    ast.Assign(
                        targets=[
                            ast.Name(id=name, ctx=ast.Store())
                        ],
                        value=self.visit(value)
                    ),
                    node
                )
            )

        if isinstance(target, ast.Name):
            current = load(target.id)
            destination = target

        elif isinstance(target, ast.Attribute):
            obj = "_sx_aug_target_" + suffix

            temporary(obj, target.value)

            current = ast.Attribute(
                value=load(obj),
                attr=target.attr,
                ctx=ast.Load()
            )

            destination = ast.Attribute(
                value=load(obj),
                attr=target.attr,
                ctx=ast.Store()
            )

        else:
            obj = "_sx_aug_target_" + suffix
            key = "_sx_aug_index_" + suffix

            temporary(obj, target.value)
            temporary(key, target.slice)

            self.used.add("_sx_checked_getitem")

            current = ast.Call(
                func=load("_sx_checked_getitem"),
                args=[load(obj), load(key)],
                keywords=[]
            )

            destination = ast.Subscript(
                value=load(obj),
                slice=load(key),
                ctx=ast.Store()
            )

        result = ast.Call(
            func=load(helper),
            args=[current, self.visit(node.value)],
            keywords=[]
        )

        statements.append(
            ast.copy_location(
                ast.Assign(
                    targets=[destination],
                    value=result
                ),
                node
            )
        )

        return statements


    def visit_UnaryOp(self, node):
        node = self.generic_visit(node)

        if isinstance(node.operand, ast.Constant):
            return node

        operators = {
            ast.USub: "_sx_unary_neg",
            ast.UAdd: "_sx_unary_pos"
        }

        helper = operators.get(type(node.op))

        if helper is None:
            return node

        self.used.add(helper)

        return ast.copy_location(
            ast.Call(
                func=ast.Name(id=helper, ctx=ast.Load()),
                args=[node.operand],
                keywords=[]
            ),
            node
        )

    def visit_Call(self, node):
        node = self.generic_visit(node)

        if (
            isinstance(node.func, ast.Name)
            and node.func.id == "abs"
            and len(node.args) == 1
            and not node.keywords
            and not isinstance(node.args[0], ast.Starred)
            and not getattr(self, "abs_shadowed", False)
        ):
            self.used.add("_sx_unary_abs")
            node.func.id = "_sx_unary_abs"

        if (isinstance(node.func, ast.Name) and node.func.id not in self.shadowed
                and not node.keywords and not any(isinstance(a, ast.Starred) for a in node.args)):
            signature = (node.func.id, len(node.args))
            helper = {("sum", 1): "_sx_sum", ("round", 2): "_sx_round"}.get(signature)
            if helper:
                self.used.add(helper)
                node.func.id = helper

        if (isinstance(node.func, ast.Attribute) and node.func.attr == "union"
                and not node.keywords):
            self.used.add("_sx_union")
            node.args.insert(0, node.func.value)
            node.func = ast.Name("_sx_union", ast.Load())

        return node


    def visit_comprehension(self, node):
        node = self.generic_visit(node)
        if not node.is_async and not (isinstance(node.iter, ast.Call)
                and isinstance(node.iter.func, ast.Name) and node.iter.func.id == "range"):
            self.used.add("_sx_prepare_iterable")
            node.iter = ast.copy_location(ast.Call(
                ast.Name("_sx_prepare_iterable", ast.Load()), [node.iter], []), node.iter)
        return node

    def visit_For(self, node):
        node = self.generic_visit(node)

        if (
            isinstance(node.iter, ast.Call)
            and isinstance(node.iter.func, ast.Name)
            and node.iter.func.id == "range"
        ):
            return node

        self.used.add("_sx_prepare_iterable")

        node.iter = ast.copy_location(
            ast.Call(
                func=ast.Name(
                    id="_sx_prepare_iterable",
                    ctx=ast.Load()
                ),
                args=[node.iter],
                keywords=[]
            ),
            node.iter
        )

        return node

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



    def build_comparison_chain(self, node):
        values = [node.left] + node.comparators

        def build(index, left):
            right = values[index + 1]
            op = node.ops[index]

            if index == len(node.ops) - 1:
                return ast.Compare(
                    left=left,
                    ops=[op],
                    comparators=[right]
                )

            name = f"_sx_chain_{index}"

            variable = ast.Name(
                id=name,
                ctx=ast.Load()
            )

            comparison = ast.Compare(
                left=left,
                ops=[op],
                comparators=[variable]
            )

            body = ast.BoolOp(
                op=ast.And(),
                values=[
                    comparison,
                    build(index + 1, variable)
                ]
            )

            return ast.Call(
                func=ast.Lambda(
                    args=ast.arguments(
                        posonlyargs=[],
                        args=[ast.arg(arg=name)],
                        kwonlyargs=[],
                        kw_defaults=[],
                        defaults=[],
                        vararg=None,
                        kwarg=None
                    ),
                    body=body
                ),
                args=[right],
                keywords=[]
            )

        first = "_sx_chain_first"

        return ast.Call(
            func=ast.Lambda(
                args=ast.arguments(
                    posonlyargs=[],
                    args=[ast.arg(arg=first)],
                    kwonlyargs=[],
                    kw_defaults=[],
                    defaults=[],
                    vararg=None,
                    kwarg=None
                ),
                body=build(
                    0,
                    ast.Name(id=first, ctx=ast.Load())
                )
            ),
            args=[values[0]],
            keywords=[]
        )

    def visit_Compare(self, node):

        if len(node.ops) > 1:
            if not any(
                isinstance(item, (
                    ast.Await, ast.Yield,
                    ast.YieldFrom, ast.NamedExpr
                ))
                for item in ast.walk(node)
            ):
                chain = self.build_comparison_chain(node)
                return self.visit(
                    ast.copy_location(chain, node)
                )

        node = self.generic_visit(node)

        if len(node.ops) != 1:
            return node

        op = node.ops[0]

        comparisons = {
            ast.Lt: "_sx_checked_lt",
            ast.LtE: "_sx_checked_le",
            ast.Gt: "_sx_checked_gt",
            ast.GtE: "_sx_checked_ge"
        }

        helper = comparisons.get(type(op))

        if helper:
            self.used.add(helper)

            return ast.copy_location(
                ast.Call(
                    func=ast.Name(
                        id=helper,
                        ctx=ast.Load()
                    ),
                    args=[node.left, node.comparators[0]],
                    keywords=[]
                ),
                node
            )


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
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(a) || globalThis.viewbolt_is_remote?.(b)) return globalThis.viewbolt_binary_operation('eq', a, b, ZeroDivisionError, py_TypeError, ValueError);")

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
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(a) || globalThis.viewbolt_is_remote?.(b)) return globalThis.viewbolt_binary_operation('add', a, b, ZeroDivisionError, py_TypeError, ValueError);")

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


def _sx_checked_sub(a, b):
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(a) || globalThis.viewbolt_is_remote?.(b)) return globalThis.viewbolt_binary_operation('sub', a, b, ZeroDivisionError, py_TypeError, ValueError);")
    return a - b

def _sx_checked_mul(a, b):
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(a) || globalThis.viewbolt_is_remote?.(b)) return globalThis.viewbolt_binary_operation('mul', a, b, ZeroDivisionError, py_TypeError, ValueError);")
    return a * b

def _sx_checked_pow(a, b):
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(a) || globalThis.viewbolt_is_remote?.(b)) return globalThis.viewbolt_binary_operation('pow', a, b, ZeroDivisionError, py_TypeError, ValueError);")
    return a ** b

def _sx_checked_lt(a, b):
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(a) || globalThis.viewbolt_is_remote?.(b)) return globalThis.viewbolt_binary_operation('lt', a, b, ZeroDivisionError, py_TypeError, ValueError);")
    return a < b

def _sx_checked_le(a, b):
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(a) || globalThis.viewbolt_is_remote?.(b)) return globalThis.viewbolt_binary_operation('le', a, b, ZeroDivisionError, py_TypeError, ValueError);")
    return a <= b

def _sx_checked_gt(a, b):
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(a) || globalThis.viewbolt_is_remote?.(b)) return globalThis.viewbolt_binary_operation('gt', a, b, ZeroDivisionError, py_TypeError, ValueError);")
    return a > b

def _sx_checked_ge(a, b):
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(a) || globalThis.viewbolt_is_remote?.(b)) return globalThis.viewbolt_binary_operation('ge', a, b, ZeroDivisionError, py_TypeError, ValueError);")
    return a >= b


def _sx_aug_add(a, b):
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(a) || globalThis.viewbolt_is_remote?.(b)) return globalThis.viewbolt_binary_operation('iadd', a, b, ZeroDivisionError, py_TypeError, ValueError);")
    a += b
    return a

def _sx_aug_sub(a, b):
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(a) || globalThis.viewbolt_is_remote?.(b)) return globalThis.viewbolt_binary_operation('isub', a, b, ZeroDivisionError, py_TypeError, ValueError);")
    a -= b
    return a

def _sx_aug_mul(a, b):
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(a) || globalThis.viewbolt_is_remote?.(b)) return globalThis.viewbolt_binary_operation('imul', a, b, ZeroDivisionError, py_TypeError, ValueError);")
    a *= b
    return a

def _sx_aug_div(a, b):
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(a) || globalThis.viewbolt_is_remote?.(b)) return globalThis.viewbolt_binary_operation('idiv', a, b, ZeroDivisionError, py_TypeError, ValueError);")
    if isinstance(b, (int, float)) and b == 0:
        raise ZeroDivisionError("division by zero")
    a /= b
    return a

def _sx_aug_floor(a, b):
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(a) || globalThis.viewbolt_is_remote?.(b)) return globalThis.viewbolt_binary_operation('ifloor', a, b, ZeroDivisionError, py_TypeError, ValueError);")
    if isinstance(b, (int, float)) and b == 0:
        raise ZeroDivisionError("division by zero")
    a = _sx_checked_floor(a, b)
    return a

def _sx_aug_mod(a, b):
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(a) || globalThis.viewbolt_is_remote?.(b)) return globalThis.viewbolt_binary_operation('imod', a, b, ZeroDivisionError, py_TypeError, ValueError);")
    if isinstance(b, (int, float)) and b == 0:
        raise ZeroDivisionError("division by zero")
    a %= b
    return a

def _sx_aug_pow(a, b):
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(a) || globalThis.viewbolt_is_remote?.(b)) return globalThis.viewbolt_binary_operation('ipow', a, b, ZeroDivisionError, py_TypeError, ValueError);")
    a **= b
    return a


def _sx_unary_neg(a):
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(a)) return globalThis.viewbolt_unary_operation('neg', a);")
    return -a

def _sx_unary_pos(a):
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(a)) return globalThis.viewbolt_unary_operation('pos', a);")
    return +a

def _sx_unary_abs(a):
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(a)) return globalThis.viewbolt_unary_operation('abs', a);")
    return abs(a)


def _sx_sum(summands):
    # Compensate for lost low bits when summing finite JS numbers.
    __pragma__("js", "{}", """
    let total = 0, correction = 0;
    for (const item of summands) {
        const next = total + item;
        if (Number.isFinite(next) && Number.isFinite(item)) {
            correction += Math.abs(total) >= Math.abs(item)
                ? (total - next) + item : (item - next) + total;
        } else {
            correction = 0;
        }
        total = next;
    }
    return correction && Number.isFinite(correction) ? total + correction : total;
    """)


def _sx_round(number, digits):
    # toFixed uses the actual binary input. Correct exact halfway cases to
    # ties-to-even. Multiplication by 2**digits is exact at these magnitudes.
    __pragma__("js", "{}", """
    if (Number.isFinite(number) && Number.isInteger(digits) && digits > 0 &&
        digits <= 100 && Math.abs(number) < 1e21) {
        if (number === 0) return number;
        let text = number.toFixed(digits);
        const last = Number(text.slice(-1));
        if (last % 2 && (Math.abs(number) * 2 ** digits) % 1 === 0.5) {
            text = text.slice(0, -1) + (last - 1);
        }
        return Number(text);
    }
    """)
    return round(number, digits)


def _sx_checked_and(a, b):
    __pragma__("js", "{}", """
    if (Array.isArray(a) && a.__class__ === set && Array.isArray(b) && b.__class__ === set) {
        const keys = new Set(b);
        return set(a.filter(item => keys.has(item)));
    }
    """)
    return a & b


def _sx_union(owner, *others):
    __pragma__("js", "{}", """
    if (Array.isArray(owner) && owner.__class__ === set) {
        const result = set(owner);
        for (const items of others) {
            for (const item of items) result.add(item);
        }
        return result;
    }
    """)
    return owner.union(*others)


def _sx_prepare_iterable(value):
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(value)) return globalThis.viewbolt_lazy_iterable(value);")
    __pragma__("js", "{}", "if (value && Object.hasOwn(value, Symbol.for('viewbolt.file.lines'))) return value[Symbol.for('viewbolt.file.lines')]();")
    # The -o backend tests len() then indexes, even on JS generators.
    # Fetch only the next requested item, including when a loop breaks.
    __pragma__("js", "{}", """
    if (value && typeof value.next === 'function' && typeof value[Symbol.iterator] === 'function') {
        let current, position = 0;
        return {
            __len__() {
                if (!current) current = value.next();
                return current.done ? position : position + 1;
            },
            __getitem__(index) {
                if (index !== position || !current || current.done) throw new Error('Invalid iterator position');
                const item = current.value;
                current = null;
                position++;
                return item;
            }
        };
    }
    """)
    return value

def _sx_checked_getitem(container, key):
    if isinstance(container, dict):
        missing = []
        value = container.get(key, missing)

        if value is missing:
            raise KeyError(key)

        return value

    return container[key]

def _sx_checked_div(a, b):
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(a) || globalThis.viewbolt_is_remote?.(b)) return globalThis.viewbolt_binary_operation('div', a, b, ZeroDivisionError, py_TypeError, ValueError);")

    if isinstance(b, (int, float)) and b == 0:
        raise ZeroDivisionError("division by zero")
    return a / b

def _sx_checked_floor(a, b):
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(a) || globalThis.viewbolt_is_remote?.(b)) return globalThis.viewbolt_binary_operation('floor', a, b, ZeroDivisionError, py_TypeError, ValueError);")

    if isinstance(b, (int, float)) and b == 0:
        raise ZeroDivisionError("integer division by zero")
    return a // b

def _sx_checked_mod(a, b):
    __pragma__("js", "{}", "if (globalThis.viewbolt_is_remote?.(a) || globalThis.viewbolt_is_remote?.(b)) return globalThis.viewbolt_binary_operation('mod', a, b, ZeroDivisionError, py_TypeError, ValueError);")

    if isinstance(a, str):
        return a % b

    if isinstance(b, (int, float)) and b == 0:
        raise ZeroDivisionError("modulo by zero")
    return a % b
'''


def transform_exception_operations(source):
    tree = ast.parse(source)

    from .expression_compat import lower_bindings
    lowered = lower_bindings(tree)
    transformer = ExceptionTransformer()
    # Never redirect calls to user-defined functions with builtin names.
    for n in ast.walk(tree):
        if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Store):
            transformer.shadowed.add(n.id)
        elif isinstance(n, ast.arg):
            transformer.shadowed.add(n.arg)
        elif isinstance(n, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef, ast.ExceptHandler)):
            transformer.shadowed.add(n.name)
        elif isinstance(n, ast.alias):
            transformer.shadowed.add(n.asname or n.name.split(".")[0])
        elif isinstance(n, ast.ImportFrom) and any(a.name == "*" for a in n.names):
            transformer.shadowed.update(("sum", "round", "abs"))
    transformer.abs_shadowed = "abs" in transformer.shadowed

    tree = transformer.visit(tree)

    if not transformer.used:
        return ast.unparse(tree) if lowered else source

    optional = {"_sx_sum", "_sx_round", "_sx_checked_and", "_sx_union"}
    helpers = [item for item in ast.parse(HELPERS).body
               if getattr(item, "name", None) not in optional - transformer.used]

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

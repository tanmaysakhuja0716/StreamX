
import ast
import json


class ExpressionCompileError(Exception):
    pass


BINARY_OPERATORS = {
    ast.Add: "+",
    ast.Sub: "-",
    ast.Mult: "*",
    ast.Div: "/",
    ast.FloorDiv: "__pyFloorDiv",
    ast.Mod: "%",
    ast.Pow: "**",
}

UNARY_OPERATORS = {
    ast.Not: "!",
    ast.USub: "-",
    ast.UAdd: "+",
    ast.Invert: "~",
}

COMPARE_OPERATORS = {
    ast.Eq: "===",
    ast.NotEq: "!==",
    ast.Lt: "<",
    ast.LtE: "<=",
    ast.Gt: ">",
    ast.GtE: ">=",
    ast.Is: "===",
    ast.IsNot: "!==",
}

BUILTINS = {
    "len": "__pyLen",
    "str": "String",
    "int": "__pyInt",
    "float": "Number",
    "bool": "__pyBool",
    "abs": "Math.abs",
    "round": "__pyRound",
    "min": "Math.min",
    "max": "Math.max",
    "range": "__pyRange",
    "list": "__pyList",
    "dict": "__pyDict",
    "set": "__pySet",
    "sum": "__pySum",
    "any": "__pyAny",
    "all": "__pyAll",
    "sorted": "__pySorted",
    "reversed": "__pyReversed",
}

METHODS = {
    "append": "push",
    "keys": "__pyKeys",
    "values": "__pyValues",
    "items": "__pyItems",
    "get": "__pyGet",
    "extend": "__pyExtend",
    "remove": "__pyRemove",
    "copy": "__pyCopy",
}


def compile_expression(node):

    if isinstance(node, ast.Constant):
        return json.dumps(node.value)

    if isinstance(node, ast.Name):
        if node.id == "True":
            return "true"
        if node.id == "False":
            return "false"
        if node.id == "None":
            return "null"
        return node.id

    if isinstance(node, (ast.List, ast.Tuple)):
        values = [compile_expression(item) for item in node.elts]
        return "[" + ", ".join(values) + "]"

    if isinstance(node, ast.Set):
        values = [compile_expression(item) for item in node.elts]
        return "new Set([" + ", ".join(values) + "])"

    if isinstance(node, ast.Dict):
        pairs = []

        for key, value in zip(node.keys, node.values):
            if key is None:
                raise ExpressionCompileError("Dictionary unpacking is not supported yet")

            key_js = compile_expression(key)
            value_js = compile_expression(value)
            pairs.append(f"[{key_js}]: {value_js}")

        return "{" + ", ".join(pairs) + "}"

    if isinstance(node, ast.BinOp):
        left = compile_expression(node.left)
        right = compile_expression(node.right)
        operator = BINARY_OPERATORS.get(type(node.op))

        if operator is None:
            raise ExpressionCompileError("Unsupported binary operator")

        if operator == "__pyFloorDiv":
            return f"__pyFloorDiv({left}, {right})"

        return f"({left} {operator} {right})"

    if isinstance(node, ast.UnaryOp):
        value = compile_expression(node.operand)

        if isinstance(node.op, ast.Not):
            return f"(!__pyTruthy({value}))"

        operator = UNARY_OPERATORS.get(type(node.op))

        if operator is None:
            raise ExpressionCompileError("Unsupported unary operator")

        return f"({operator}{value})"

    if isinstance(node, ast.BoolOp):
        operator = "&&" if isinstance(node.op, ast.And) else "||"
        values = [compile_expression(item) for item in node.values]
        return "(" + f" {operator} ".join(values) + ")"

    if isinstance(node, ast.Compare):
        left = compile_expression(node.left)
        conditions = []

        for operator_node, comparator in zip(node.ops, node.comparators):
            right = compile_expression(comparator)

            if isinstance(operator_node, ast.In):
                condition = f"__pyContains({right}, {left})"
            elif isinstance(operator_node, ast.NotIn):
                condition = f"!__pyContains({right}, {left})"
            else:
                operator = COMPARE_OPERATORS.get(type(operator_node))

                if operator is None:
                    raise ExpressionCompileError("Unsupported comparison operator")

                condition = f"({left} {operator} {right})"

            conditions.append(condition)
            left = right

        return "(" + " && ".join(conditions) + ")"

    if isinstance(node, ast.IfExp):
        condition = compile_expression(node.test)
        yes = compile_expression(node.body)
        no = compile_expression(node.orelse)
        return f"(__pyTruthy({condition}) ? {yes} : {no})"

    if isinstance(node, ast.Attribute):
        value = compile_expression(node.value)
        return f"{value}.{node.attr}"

    if isinstance(node, ast.Subscript):
        value = compile_expression(node.value)
        index = compile_expression(node.slice)
        return f"{value}[{index}]"

    if isinstance(node, ast.Slice):
        raise ExpressionCompileError("Slice expressions are not supported yet")

    if isinstance(node, ast.Call):
        args = [compile_expression(arg) for arg in node.args]

        if node.keywords:
            raise ExpressionCompileError(
                "Keyword arguments are not supported in expressions yet"
            )

        if isinstance(node.func, ast.Name):
            function = BUILTINS.get(node.func.id, node.func.id)
            return f"{function}({', '.join(args)})"

        if isinstance(node.func, ast.Attribute):
            owner = compile_expression(node.func.value)
            method = node.func.attr

            if method in ("append", "extend", "remove", "get", "copy"):
                helper = METHODS[method]
                return f"{helper}({owner}{', ' if args else ''}{', '.join(args)})"

            if method in ("keys", "values", "items"):
                helper = METHODS[method]
                return f"{helper}({owner})"

            if method == "pop":
                return f"{owner}.splice({args[0]}, 1)[0]"

            return f"{owner}.{method}({', '.join(args)})"

        function = compile_expression(node.func)
        return f"{function}({', '.join(args)})"

    if isinstance(node, ast.ListComp):
        generator = node.generators[0]

        if generator.is_async or not isinstance(generator.target, ast.Name):
            raise ExpressionCompileError("Unsupported list comprehension target")

        variable = generator.target.id
        iterable = compile_expression(generator.iter)
        element = compile_expression(node.elt)

        condition = "true"
        for item in generator.ifs:
            condition += " && __pyTruthy(" + compile_expression(item) + ")"

        return (
            "(() => { const __out = []; "
            f"for (const {variable} of {iterable}) {{ "
            f"if ({condition}) __out.push({element}); "
            "}"
            "return __out; })()"
        )

    if isinstance(node, ast.SetComp):
        generator = node.generators[0]

        if generator.is_async or not isinstance(generator.target, ast.Name):
            raise ExpressionCompileError("Unsupported set comprehension target")

        variable = generator.target.id
        iterable = compile_expression(generator.iter)
        element = compile_expression(node.elt)

        condition = "true"
        for item in generator.ifs:
            condition += " && __pyTruthy(" + compile_expression(item) + ")"

        return (
            "(() => { const __out = new Set(); "
            f"for (const {variable} of {iterable}) {{ "
            f"if ({condition}) __out.add({element}); "
            "}"
            "return __out; })()"
        )

    if isinstance(node, ast.DictComp):
        generator = node.generators[0]

        if generator.is_async or not isinstance(generator.target, ast.Name):
            raise ExpressionCompileError("Unsupported dict comprehension target")

        variable = generator.target.id
        iterable = compile_expression(generator.iter)
        key = compile_expression(node.key)
        value = compile_expression(node.value)

        condition = "true"
        for item in generator.ifs:
            condition += " && __pyTruthy(" + compile_expression(item) + ")"

        return (
            "(() => { const __out = {}; "
            f"for (const {variable} of {iterable}) {{ "
            f"if ({condition}) __out[{key}] = {value}; "
            "}"
            "return __out; })()"
        )

    if isinstance(node, ast.JoinedStr):
        parts = []

        for item in node.values:
            if isinstance(item, ast.Constant):
                parts.append(json.dumps(item.value))
            elif isinstance(item, ast.FormattedValue):
                value = compile_expression(item.value)
                parts.append(f"String({value})")
            else:
                raise ExpressionCompileError("Unsupported f-string expression")

        return "(" + " + ".join(parts) + ")"

    raise ExpressionCompileError(
        f"Unsupported expression: {type(node).__name__}"
    )


def compile_source_expression(source):
    tree = ast.parse(source, mode="eval")
    return compile_expression(tree.body)

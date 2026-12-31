
import ast

from viewbolt_ui.compiler.expression_compiler import (
    compile_expression,
    ExpressionCompileError,
)


ASSIGNMENT_OPERATORS = {
    ast.Add: "+",
    ast.Sub: "-",
    ast.Mult: "*",
    ast.Div: "/",
    ast.FloorDiv: "__pyFloorDiv",
    ast.Mod: "%",
    ast.Pow: "**",
}


def indent(code, level=1):
    prefix = "    " * level
    return "\n".join(
        prefix + line if line else ""
        for line in code.splitlines()
    )


def collect_variables(statements):
    variables = set()

    def visit(node):
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.Lambda)):
            return

        if isinstance(node, ast.Name) and isinstance(node.ctx, ast.Store):
            variables.add(node.id)

        for child in ast.iter_child_nodes(node):
            visit(child)

    for statement in statements:
        visit(statement)

    return sorted(variables)


def compile_block(statements, level=1):
    output = []

    for statement in statements:
        compiled = compile_statement(statement, level)

        if compiled:
            output.append(compiled)

    return "\n".join(output)


def compile_function(node, level):
    if node.decorator_list:
        raise ExpressionCompileError("Function decorators are not supported yet")

    if node.args.vararg or node.args.kwarg or node.args.kwonlyargs:
        raise ExpressionCompileError(
            "*args, **kwargs and keyword-only arguments are not supported yet"
        )

    if node.args.posonlyargs:
        raise ExpressionCompileError(
            "Positional-only arguments are not supported yet"
        )

    parameters = [arg.arg for arg in node.args.args]
    defaults = node.args.defaults

    default_start = len(parameters) - len(defaults)
    compiled_parameters = []

    for index, parameter in enumerate(parameters):
        if index >= default_start:
            default = compile_expression(defaults[index - default_start])
            compiled_parameters.append(f"{parameter} = {default}")
        else:
            compiled_parameters.append(parameter)

    header = (
        f"function {node.name}"
        f"({', '.join(compiled_parameters)}) {{"
    )

    locals_found = collect_variables(node.body)
    local_variables = [
        name for name in locals_found
        if name not in parameters
    ]

    body_parts = []

    if local_variables:
        body_parts.append(
            indent("let " + ", ".join(local_variables) + ";", level + 1)
        )

    body = compile_block(node.body, level + 1)

    if body:
        body_parts.append(body)

    if not body_parts:
        body_parts.append(indent("return null;", level + 1))

    result = indent(header, level)
    result += "\n" + "\n".join(body_parts)
    result += "\n" + indent("}", level)

    return result


def compile_statement(node, level=1):

    if isinstance(node, ast.FunctionDef):
        return compile_function(node, level)

    if isinstance(node, ast.Return):
        if node.value is None:
            value = "null"
        else:
            value = compile_expression(node.value)

        return indent(f"return {value};", level)

    if isinstance(node, ast.Assign):
        if len(node.targets) != 1:
            raise ExpressionCompileError(
                "Multiple assignment targets are not supported yet"
            )

        target = node.targets[0]

        value = compile_expression(node.value)

        if isinstance(target, ast.Name):
            return indent(f"{target.id} = {value};", level)

        if isinstance(target, (ast.Tuple, ast.List)):
            if not all(isinstance(item, ast.Name) for item in target.elts):
                raise ExpressionCompileError(
                    "Tuple unpacking currently supports variable names only"
                )

            names = ", ".join(item.id for item in target.elts)
            return indent(f"[{names}] = {value};", level)

        raise ExpressionCompileError(
            "Unsupported assignment target"
        )

    if isinstance(node, ast.AnnAssign):
        if not isinstance(node.target, ast.Name):
            raise ExpressionCompileError(
                "Only simple annotated assignments are supported"
            )

        if node.value is None:
            return ""

        value = compile_expression(node.value)
        return indent(f"{node.target.id} = {value};", level)

    if isinstance(node, ast.AugAssign):
        if not isinstance(node.target, ast.Name):
            raise ExpressionCompileError(
                "Only simple variable augmented assignments are supported"
            )

        operator = ASSIGNMENT_OPERATORS.get(type(node.op))

        if operator is None:
            raise ExpressionCompileError("Unsupported augmented assignment")

        value = compile_expression(node.value)

        if operator == "__pyFloorDiv":
            code = f"{node.target.id} = __pyFloorDiv({node.target.id}, {value});"
        else:
            code = f"{node.target.id} {operator}= {value};"

        return indent(code, level)

    if isinstance(node, ast.Expr):
        return indent(compile_expression(node.value) + ";", level)

    if isinstance(node, ast.If):
        condition = compile_expression(node.test)
        body = compile_block(node.body, level + 1)

        output = indent(f"if (__pyTruthy({condition})) {{", level)
        output += "\n" + (body or indent(";", level + 1))
        output += "\n" + indent("}", level)

        if node.orelse:
            if len(node.orelse) == 1 and isinstance(node.orelse[0], ast.If):
                elif_code = compile_statement(node.orelse[0], level)
                output += " else " + elif_code.lstrip()
            else:
                else_body = compile_block(node.orelse, level + 1)
                output += " else {\n"
                output += else_body or indent(";", level + 1)
                output += "\n" + indent("}", level)

        return output

    if isinstance(node, ast.With):
        if len(node.items) != 1:
            raise ExpressionCompileError(
                "Only one context manager per with statement is supported yet"
            )

        item = node.items[0]
        if item.optional_vars is not None:
            raise ExpressionCompileError(
                "with ... as ... is not supported yet"
            )

        context = compile_expression(item.context_expr)
        body = compile_block(node.body, level + 1)

        output = indent(
            f"__streamlit.with_context({context}, () => {{", level
        )
        output += "\n" + (body or indent(";", level + 1))
        output += "\n" + indent("});", level)
        return output

    if isinstance(node, ast.For):
        if not isinstance(node.target, ast.Name):
            raise ExpressionCompileError("For loop needs one variable")

        target = node.target.id
        iterable = compile_expression(node.iter)
        body = compile_block(node.body, level + 1)

        output = indent(f"for ({target} of {iterable}) {{", level)
        output += "\n" + (body or indent(";", level + 1))
        output += "\n" + indent("}", level)

        if node.orelse:
            raise ExpressionCompileError("For-else is not supported yet")

        return output

    if isinstance(node, ast.While):
        condition = compile_expression(node.test)
        body = compile_block(node.body, level + 1)

        output = indent(f"while (__pyTruthy({condition})) {{", level)
        output += "\n" + (body or indent(";", level + 1))
        output += "\n" + indent("}", level)

        if node.orelse:
            raise ExpressionCompileError("While-else is not supported yet")

        return output

    if isinstance(node, ast.Break):
        return indent("break;", level)

    if isinstance(node, ast.Continue):
        return indent("continue;", level)

    if isinstance(node, ast.Pass):
        return indent(";", level)

    raise ExpressionCompileError(
        f"Unsupported statement: {type(node).__name__}"
    )


def compile_source(source):
    tree = ast.parse(source)
    variables = collect_variables(tree.body)
    output = []

    if variables:
        output.append("let " + ", ".join(variables) + ";")

    for statement in tree.body:
        compiled = compile_statement(statement)

        if compiled:
            output.append(compiled)

    return "\n\n".join(output)

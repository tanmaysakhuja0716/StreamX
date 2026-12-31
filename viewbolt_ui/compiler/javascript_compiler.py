
import ast

from viewbolt_ui.compiler.expression_compiler import compile_expression
from viewbolt_ui.compiler.statement_compiler import (
    compile_statement,
    collect_variables,
)


RUNTIME_HELPERS = [
    "__pyTruthy",
    "__pyLen",
    "__pyInt",
    "__pyBool",
    "__pyRound",
    "__pyFloorDiv",
    "__pyContains",
    "__pyRange",
    "__pyList",
    "__pyDict",
    "__pySet",
    "__pySum",
    "__pyAny",
    "__pyAll",
    "__pySorted",
    "__pyReversed",
    "__pyKeys",
    "__pyValues",
    "__pyItems",
    "__pyGet",
    "__pyExtend",
    "__pyRemove",
    "__pyCopy",
]


def compile_javascript(source):
    tree = ast.parse(source)

    streamlit_alias = None
    statements = []

    for node in tree.body:
        if isinstance(node, ast.Import):
            for item in node.names:
                if item.name == "streamlit":
                    if streamlit_alias is not None:
                        raise ValueError("Import streamlit only once")

                    streamlit_alias = item.asname or "streamlit"
                else:
                    raise ValueError(
                        f"Import not supported yet: {item.name}"
                    )

            continue

        if isinstance(node, ast.ImportFrom):
            raise ValueError(
                "Use import streamlit as st syntax"
            )

        statements.append(node)

    if streamlit_alias is None:
        raise ValueError(
            "Import streamlit before using components"
        )

    variables = collect_variables(statements)

    output = [
        "import {",
        "    " + ",\n    ".join(RUNTIME_HELPERS),
        '} from "./core/python_runtime.js";',
        "",
        f"export function runPythonApp(__streamlit) {{",
        f"    const {streamlit_alias} = __streamlit;",
    ]

    if variables:
        output.append(
            "    let " + ", ".join(variables) + ";"
        )

    for node in statements:
        compiled = compile_statement(node, level=1)

        if compiled:
            output.append(compiled)

    output.append("}")
    return "\n".join(output)


if __name__ == "__main__":
    with open("examples/app.py", encoding="utf-8") as file:
        source = file.read()

    javascript = compile_javascript(source)

    with open("renderer/python_app.js", "w", encoding="utf-8") as file:
        file.write(javascript)

    print("Python to JavaScript compilation successful!")
    print(javascript)

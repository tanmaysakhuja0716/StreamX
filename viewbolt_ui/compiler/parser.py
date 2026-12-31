
import ast
import json


SUPPORTED_ELEMENTS = {
    "title", "header", "subheader", "text", "caption",
    "markdown", "code", "divider",
    "input", "text_input", "text_area", "number_input",
    "button", "checkbox", "toggle", "radio", "selectbox",
    "success", "info", "warning", "error",
    "date_input", "time_input", "slider", "select_slider",
    "color_picker", "metric", "progress",
    "image", "audio", "video", "file_uploader",
    "download_button", "link_button",
    "expander", "tabs",
    "columns", "container", "sidebar", "empty", "spinner",
    "form",
"form_submit_button",
"write",
"json",
"dataframe",
"table",
"multiselect",
"pills",
"segmented_control",
"toast",
"badge",
"help",
"exception",
"latex",
"logo",
"line_chart",
"bar_chart",
"area_chart",
"scatter_chart",
"plotly_chart","chat_message",
"chat_input",
"status",
"popover",
"page_link",
"feedback",
"dialog",
"balloons",
"snow",
"data_editor",

}


def constant(node):
    if isinstance(node, ast.Constant):
        return node.value
    raise ValueError("Only constant values are supported here")


def get_streamlit_call(node, alias):
    if not isinstance(node, ast.Call):
        return None

    func = node.func

    if not isinstance(func, ast.Attribute):
        return None

    if not isinstance(func.value, ast.Name):
        return None

    if func.value.id != alias:
        return None

    return func.attr


def compile_python(source):
    tree = ast.parse(source)

    alias = None
    config = {"layout": "centered"}

    for node in tree.body:
        if isinstance(node, ast.Import):
            for item in node.names:
                if item.name == "streamlit":
                    alias = item.asname or "streamlit"

        elif isinstance(node, ast.ImportFrom):
            if node.module == "streamlit":
                raise ValueError("Use import streamlit as st syntax")

    if alias is None:
        raise ValueError("Import streamlit before using components")

    elements = []
    contexts = {}

    def parse_call(call, variable=None):
        element_type = get_streamlit_call(call, alias)

        if element_type is None:
            raise ValueError("Use Streamlit component syntax")

        if element_type == "set_page_config":
            for keyword in call.keywords:
                if keyword.arg == "layout":
                    layout = constant(keyword.value)

                    if layout not in {"wide", "centered"}:
                        raise ValueError("Layout must be wide or centered")

                    config["layout"] = layout

            return None

        if element_type not in SUPPORTED_ELEMENTS:
            raise ValueError(f"Unsupported element: {element_type}")
        if element_type == "form":
            if len(call.args) != 1 or call.keywords:
                raise ValueError("form expects one label")

            label = constant(call.args[0])

            if not isinstance(label, str):
                raise ValueError("Form label must be a string")

            return {
                "type": "form",
                "label": label,
                "children": []
            }

        if element_type == "form_submit_button":
            if len(call.args) > 1 or call.keywords:
                raise ValueError("form_submit_button accepts one label")

            label = constant(call.args[0]) if call.args else "Submit"

            if not isinstance(label, str):
                raise ValueError("Submit label must be a string")

            return {
                "type": "form_submit_button",
                "label": label
            }

        if element_type == "write":
            if not call.args or call.keywords:
                raise ValueError("write expects one or more values")

            try:
                values = [ast.literal_eval(arg) for arg in call.args]
            except (ValueError, TypeError):
                raise ValueError("write currently supports literal values only")

            return {
                "type": "write",
                "values": values
            }

        if element_type == "json":
            if len(call.args) != 1 or call.keywords:
                raise ValueError("json expects one value")

            try:
                value = ast.literal_eval(call.args[0])
                json.dumps(value)
            except (ValueError, TypeError):
                raise ValueError("json currently supports literal JSON-compatible values")

            return {
                "type": "json",
                "value": value
            }

        if element_type == "dataframe":
            if len(call.args) != 1 or call.keywords:
                raise ValueError("dataframe expects one data argument")

            try:
                data = ast.literal_eval(call.args[0])
            except (ValueError, TypeError):
                raise ValueError("dataframe currently supports literal data only")

            if not isinstance(data, (list, tuple)):
                raise ValueError("dataframe data must be a list or tuple")

            data = list(data)

            if data and not all(
                isinstance(row, (dict, list, tuple))
                for row in data
            ):
                raise ValueError("Dataframe rows must be dictionaries or lists")

            if data and isinstance(data[0], dict):
                if not all(isinstance(row, dict) for row in data):
                    raise ValueError("Dataframe rows must use the same structure")

            elif data:
                if not all(isinstance(row, (list, tuple)) for row in data):
                    raise ValueError("Dataframe rows must use the same structure")

                if len({len(row) for row in data}) != 1:
                    raise ValueError("All dataframe rows must have equal length")

            return {
                "type": "dataframe",
                "data": data
            }
        if element_type == "data_editor":
            if len(call.args) != 1:
                raise ValueError("data_editor expects one data argument")

            allowed_keywords = {"columns", "key", "disabled"}
            kwargs = {}

            for keyword in call.keywords:
                if keyword.arg not in allowed_keywords:
                    raise ValueError(
                        f"Unsupported data_editor argument: {keyword.arg}"
                    )

                if keyword.arg in kwargs:
                    raise ValueError(
                        f"Duplicate data_editor argument: {keyword.arg}"
                    )

                try:
                    kwargs[keyword.arg] = ast.literal_eval(keyword.value)
                except (ValueError, TypeError):
                    raise ValueError(
                        f"data_editor {keyword.arg} must be a literal value"
                    )

            try:
                data = ast.literal_eval(call.args[0])
            except (ValueError, TypeError):
                raise ValueError(
                    "data_editor currently supports literal data only"
                )

            if not isinstance(data, (list, tuple)):
                raise ValueError("data_editor data must be a list or tuple")

            data = list(data)

            if data and not all(
                isinstance(row, (dict, list, tuple))
                for row in data
            ):
                raise ValueError(
                    "data_editor rows must be dictionaries or lists"
                )

            if data and isinstance(data[0], dict):
                if not all(isinstance(row, dict) for row in data):
                    raise ValueError(
                        "All data_editor rows must use the same structure"
                    )

                if any(set(row.keys()) != set(data[0].keys()) for row in data):
                    raise ValueError(
                        "All data_editor rows must have the same columns"
                    )

                inferred_columns = list(data[0].keys())

            elif data:
                if not all(isinstance(row, (list, tuple)) for row in data):
                    raise ValueError(
                        "All data_editor rows must use the same structure"
                    )

                if len({len(row) for row in data}) != 1:
                    raise ValueError(
                        "All data_editor rows must have equal length"
                    )

                inferred_columns = [
                    f"Column {index + 1}"
                    for index in range(len(data[0]))
                ]

                data = [list(row) for row in data]

            else:
                inferred_columns = []

            columns = kwargs.get("columns", inferred_columns)
            key = kwargs.get("key")
            disabled = kwargs.get("disabled", False)

            if not isinstance(columns, (list, tuple)):
                raise ValueError("data_editor columns must be a list or tuple")

            if not all(isinstance(column, str) for column in columns):
                raise ValueError("data_editor column names must be strings")

            if len(set(columns)) != len(columns):
                raise ValueError("data_editor columns must be unique")

            if key is not None and not isinstance(key, str):
                raise ValueError("data_editor key must be a string")

            if not isinstance(disabled, bool):
                raise ValueError("data_editor disabled must be boolean")

            if data and isinstance(data[0], dict):
                if any(column not in data[0] for column in columns):
                    raise ValueError(
                        "Every data_editor column must exist in the data"
                    )

            if data and isinstance(data[0], list):
                if len(columns) != len(data[0]):
                    raise ValueError(
                        "Column count must match data row length"
                    )

            return {
                "type": "data_editor",
                "data": data,
                "columns": list(columns),
                "key": key or f"data_editor_{call.lineno}",
                "disabled": disabled,
                "id": f"data_editor_{call.lineno}"
            }
        if element_type == "toast":
            if len(call.args) != 1 or call.keywords:
                raise ValueError("toast expects one message")

            message = constant(call.args[0])

            if not isinstance(message, str):
                raise ValueError("Toast message must be a string")

            return {
                "type": "toast",
                "message": message
            }

        if element_type == "table":
            if len(call.args) != 1 or call.keywords:
                raise ValueError("table expects one data argument")

            try:
                data = ast.literal_eval(call.args[0])
            except (ValueError, TypeError):
                raise ValueError("table currently supports literal data only")

            if not isinstance(data, (list, tuple)):
                raise ValueError("Table data must be a list or tuple")

            return {
                "type": "table",
                "data": list(data)
            }

        if element_type in {"multiselect", "pills", "segmented_control"}:
            if len(call.args) != 2 or call.keywords:
                raise ValueError(f"{element_type} expects label and options")

            label = constant(call.args[0])

            try:
                options = ast.literal_eval(call.args[1])
            except (ValueError, TypeError):
                raise ValueError("Options must be literal values")

            if not isinstance(label, str):
                raise ValueError("Label must be a string")

            if not isinstance(options, (list, tuple)) or not options:
                raise ValueError("Options must be a non-empty list")

            if not all(isinstance(option, str) for option in options):
                raise ValueError("Options must contain strings")

            return {
                "type": element_type,
                "label": label,
                "options": list(options),
                "id": f"{element_type}_{call.lineno}"
            }
        if element_type in {"chat_message", "status", "popover"}:
            if len(call.args) != 1 or call.keywords:
                raise ValueError(f"{element_type} expects one label")

            label = constant(call.args[0])

            if not isinstance(label, str):
                raise ValueError("Label must be a string")

            return {
                "type": element_type,
                "label": label,
                "children": []
            }

        if element_type == "chat_input":
            if len(call.args) > 1 or call.keywords:
                raise ValueError("chat_input accepts one placeholder")

            label = constant(call.args[0]) if call.args else "Message..."

            if not isinstance(label, str):
                raise ValueError("Placeholder must be a string")

            return {
                "type": "chat_input",
                "label": label,
                "id": f"chat_input_{call.lineno}"
            }

        if element_type == "page_link":
            if len(call.args) != 2 or call.keywords:
                raise ValueError("page_link expects URL and label")

            url = constant(call.args[0])
            label = constant(call.args[1])

            if not isinstance(url, str) or not isinstance(label, str):
                raise ValueError("URL and label must be strings")

            return {
                "type": "page_link",
                "url": url,
                "label": label
            }
        if element_type == "feedback":
            if len(call.args) > 1 or len(call.keywords) > 0:
                raise ValueError("feedback accepts one options argument")

            options = constant(call.args[0]) if call.args else "thumbs"

            if options not in {"thumbs", "faces", "stars"}:
                raise ValueError("Invalid feedback options")

            return {
                "type": "feedback",
                "label": "Share your feedback",
                "options": options,
                "id": f"feedback_{call.lineno}"
            }

        if element_type == "dialog":
            if len(call.args) != 1 or call.keywords:
                raise ValueError("dialog expects one title")

            label = constant(call.args[0])

            if not isinstance(label, str):
                raise ValueError("Dialog title must be a string")

            return {
                "type": "dialog",
                "label": label,
                "children": []
            }

        if element_type in {"balloons", "snow"}:
            if call.args or call.keywords:
                raise ValueError(f"{element_type} takes no arguments")

            return {"type": element_type}

        if element_type == "divider":
            if call.args or call.keywords:
                raise ValueError("divider() takes no arguments")
            return {"type": "divider"}

        if element_type == "empty":
            if call.args or call.keywords:
                raise ValueError("empty() takes no arguments")
            return {"type": "empty"}
        if element_type == "container":
            if call.args:
                raise ValueError("container does not accept positional arguments")

            border = False

            for keyword in call.keywords:
                if keyword.arg != "border":
                    raise ValueError("Unsupported container argument")

                border = constant(keyword.value)

                if not isinstance(border, bool):
                    raise ValueError("Container border must be boolean")

            return {
                "type": "container",
                "border": border,
                "children": []
            }

        if element_type == "sidebar":
            if call.args or call.keywords:
                raise ValueError("sidebar() takes no arguments")

            return {
                "type": "sidebar",
                "children": []
            }

       

        if element_type == "expander":
            if len(call.args) != 1 or call.keywords:
                raise ValueError("expander expects one label")

            return {
                "type": "expander",
                "label": constant(call.args[0]),
                "children": []
            }

        if element_type == "spinner":
            if len(call.args) != 1 or call.keywords:
                raise ValueError("spinner expects one message")

            return {
                "type": "spinner",
                "label": constant(call.args[0]),
                "children": []
            }

        if element_type == "columns":
            if len(call.args) != 1 or call.keywords:
                raise ValueError("columns expects a number or list of ratios")

            value = call.args[0]

            if isinstance(value, ast.Constant):
                count = value.value
                if not isinstance(count, int) or count < 1 or count > 12:
                    raise ValueError("Columns count must be between 1 and 12")
                ratios = [1] * count

            elif isinstance(value, (ast.List, ast.Tuple)):
                ratios = [constant(x) for x in value.elts]

                if not ratios or not all(
                    isinstance(x, (int, float)) and x > 0
                    for x in ratios
                ):
                    raise ValueError("Column ratios must be positive numbers")

            else:
                raise ValueError("Invalid columns argument")

            columns = [
                {"type": "container", "children": [], "ratio": ratio}
                for ratio in ratios
            ]

            return {
                "type": "columns",
                "children": columns
            }

        if element_type == "tabs":
            if len(call.args) != 1 or call.keywords:
                raise ValueError("tabs expects a list of names")

            options_node = call.args[0]

            if not isinstance(options_node, (ast.List, ast.Tuple)):
                raise ValueError("Tabs must be a list or tuple")

            options = [constant(x) for x in options_node.elts]

            if not options or not all(isinstance(x, str) for x in options):
                raise ValueError("Tab names must be non-empty strings")

            tabs = [
                {"label": name, "children": []}
                for name in options
            ]

            return {
                "type": "tabs",
                "tabs": tabs
            }

        if element_type in {"download_button", "link_button"}:
            if len(call.args) != 2 or call.keywords:
                raise ValueError(f"{element_type} expects two arguments")

            label = constant(call.args[0])
            value = constant(call.args[1])

            if not isinstance(label, str) or not isinstance(value, str):
                raise ValueError("Label and data/URL must be strings")

            if element_type == "download_button":
                return {
                    "type": element_type,
                    "label": label,
                    "data": value
                }

            return {
                "type": element_type,
                "label": label,
                "url": value
            }

        if element_type == "slider":
            if len(call.args) != 3 or call.keywords:
                raise ValueError("slider expects label, minimum and maximum")

            label, minimum, maximum = [constant(x) for x in call.args]

            if not isinstance(label, str):
                raise ValueError("Slider label must be a string")

            if not all(isinstance(x, (int, float)) for x in (minimum, maximum)):
                raise ValueError("Slider limits must be numbers")

            if minimum >= maximum:
                raise ValueError("Minimum must be smaller than maximum")

            return {
                "type": "slider",
                "label": label,
                "min": minimum,
                "max": maximum,
                "id": f"slider_{call.lineno}"
            }

        if element_type == "select_slider":
            if len(call.args) != 2 or call.keywords:
                raise ValueError("select_slider expects label and options")

            label = constant(call.args[0])
            options_node = call.args[1]

            if not isinstance(label, str):
                raise ValueError("Label must be a string")

            if not isinstance(options_node, (ast.List, ast.Tuple)):
                raise ValueError("Options must be a list or tuple")

            options = [str(constant(x)) for x in options_node.elts]

            if not options:
                raise ValueError("Options cannot be empty")

            return {
                "type": element_type,
                "label": label,
                "options": options,
                "id": f"{element_type}_{call.lineno}"
            }
        if element_type in {
            "line_chart", "bar_chart", "area_chart",
            "scatter_chart", "plotly_chart"
        }:
            if len(call.args) != 1 or call.keywords:
                raise ValueError(f"{element_type} expects one data argument")

            try:
                data = ast.literal_eval(call.args[0])
            except (ValueError, TypeError):
                raise ValueError("Charts currently support literal data only")

            if element_type == "plotly_chart":
                if not isinstance(data, dict) or not isinstance(data.get("y"), list):
                    raise ValueError(
                        "plotly_chart adapter expects {'x': [...], 'y': [...]}"
                    )
                values = data["y"]
            else:
                if not isinstance(data, (list, tuple)):
                    raise ValueError("Chart data must be a list or tuple")
                values = data

            if not values or not all(
                isinstance(value, (int, float)) and not isinstance(value, bool)
                for value in values
            ):
                raise ValueError("Chart values must be numeric")

            return {
                "type": element_type,
                "data": data if element_type == "plotly_chart" else list(data)
            }

        if element_type == "metric":
            if len(call.args) != 2 or call.keywords:
                raise ValueError("metric expects label and value")

            label, value = [constant(x) for x in call.args]

            if not isinstance(label, str) or not isinstance(value, (str, int, float)):
                raise ValueError("Invalid metric arguments")

            return {"type": "metric", "label": label, "value": value}

        if element_type == "progress":
            if len(call.args) != 1 or call.keywords:
                raise ValueError("progress expects one value")

            value = constant(call.args[0])

            if not isinstance(value, (int, float)) or not 0 <= value <= 1:
                raise ValueError("Progress must be between 0 and 1")

            return {"type": "progress", "value": value}
        if element_type == "logo":
            if len(call.args) != 1 or call.keywords:
                raise ValueError("logo expects one image URL")

            src = constant(call.args[0])

            if not isinstance(src, str):
                raise ValueError("Logo URL must be a string")

            return {
                "type": "logo",
                "src": src
            }

        if element_type in {"image", "audio", "video"}:
            if len(call.args) != 1 or call.keywords:
                raise ValueError(f"{element_type} expects one URL")

            return {
                "type": element_type,
                "src": constant(call.args[0])
            }

        if element_type in {"radio", "selectbox"}:
            if variable is not None:
                raise ValueError("Widget assignments are not supported yet")

            if len(call.args) != 2 or call.keywords:
                raise ValueError(f"{element_type} expects label and options")

            label = constant(call.args[0])
            options_node = call.args[1]

            if not isinstance(label, str):
                raise ValueError("Label must be a string")

            if not isinstance(options_node, (ast.List, ast.Tuple)):
                raise ValueError("Options must be a list or tuple")

            options = [constant(x) for x in options_node.elts]

            if not options or not all(isinstance(x, str) for x in options):
                raise ValueError("Options must contain strings")

            return {
                "type": element_type,
                "label": label,
                "options": options,
                "id": f"{element_type}_{call.lineno}"
            }

        if len(call.args) != 1 or call.keywords:
            raise ValueError(f"{element_type} expects one argument")

        value = constant(call.args[0])

        if not isinstance(value, str):
            raise ValueError("Component argument must be a string")

        if variable is not None:
            if element_type not in {"input", "text_input"}:
                raise ValueError("Only input widgets can be assigned")

            return {
                "type": "input",
                "label": value,
                "id": f"input_{call.lineno}",
                "variable": variable
            }

        if element_type == "text_input":
            element_type = "input"

        key = "value" if element_type in {"title", "text"} else "label"

        element = {
            "type": element_type,
            key: value
        }

        if element_type in {
            "input", "checkbox", "toggle", "number_input",
            "text_area", "date_input", "time_input",
            "color_picker", "file_uploader"
        }:
            element["id"] = f"{element_type}_{call.lineno}"

        return element

    def process_statements(statements, output):
        for node in statements:

            if isinstance(node, (ast.Import, ast.ImportFrom)):
                continue

            # Context managers: with ...
            if isinstance(node, ast.With):
                for item in node.items:
                    context_expr = item.context_expr
                    append_context = True

                    # with st.sidebar:
                    if (
                        isinstance(context_expr, ast.Attribute)
                        and isinstance(context_expr.value, ast.Name)
                        and context_expr.value.id == alias
                        and context_expr.attr == "sidebar"
                    ):
                        element = {
                            "type": "sidebar",
                            "children": []
                        }

                    # with tab1: / with col1:
                    elif (
                        isinstance(context_expr, ast.Name)
                        and context_expr.id in contexts
                    ):
                        element = contexts[context_expr.id]
                        append_context = False

                    # with st.expander(...), st.form(...), etc.
                    elif isinstance(context_expr, ast.Call):
                        element = parse_call(context_expr)

                    else:
                        raise ValueError("Unsupported with statement")

                    if element is None:
                        raise ValueError("Invalid context manager")

                    if element["type"] in {"tabs", "columns"}:
                        raise ValueError(
                            "Use assigned tabs/columns with 'with tab1:' or 'with col1:'"
                        )

                    if append_context:
                        output.append(element)

                    process_statements(node.body, element["children"])

                continue

            # Assignments
            if isinstance(node, ast.Assign):
                if len(node.targets) != 1:
                    raise ValueError("Only single assignments are supported")

                target = node.targets[0]
                call = node.value

                # tab1, tab2 = st.tabs(...)
                if isinstance(target, (ast.Tuple, ast.List)):
                    names = target.elts
                    element_type = get_streamlit_call(call, alias)

                    if element_type not in {"tabs", "columns"}:
                        raise ValueError("Tuple assignment only supports tabs and columns")

                    element = parse_call(call)
                    output.append(element)

                    if element_type == "tabs":
                        if len(names) != len(element["tabs"]):
                            raise ValueError("Tab variable count does not match tab count")

                        for name, tab in zip(names, element["tabs"]):
                            if not isinstance(name, ast.Name):
                                raise ValueError("Invalid tab variable")
                            contexts[name.id] = tab
                    else:
                        if len(names) != len(element["children"]):
                            raise ValueError("Column variable count does not match column count")

                        for name, column in zip(names, element["children"]):
                            if not isinstance(name, ast.Name):
                                raise ValueError("Invalid column variable")
                            contexts[name.id] = column

                    continue

                if not isinstance(target, ast.Name):
                    raise ValueError("Only simple variables are supported")

                variable = target.id

                # col1, col2 = st.columns(2) is handled above
                element = parse_call(call, variable)
                if element is not None:
                    output.append(element)

                continue

            # Normal component calls
            if isinstance(node, ast.Expr) and isinstance(node.value, ast.Call):
                element = parse_call(node.value)

                if element is not None:
                    output.append(element)

                continue

            raise ValueError(f"Unsupported statement: {type(node).__name__}")

    process_statements(tree.body, elements)

    return {
        "config": config,
        "elements": elements
    }


if __name__ == "__main__":
    with open("examples/app.py", encoding="utf-8") as file:
        source = file.read()

    result = compile_python(source)

    with open("renderer/ui.json", "w", encoding="utf-8") as file:
        json.dump(result, file, indent=4)

    print("ViewBolt UI compiled successfully!")
    print(json.dumps(result, indent=4))

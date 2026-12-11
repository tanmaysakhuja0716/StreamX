import re


def classify_compilation_error(error):
    message = str(error).strip()
    lower = message.lower()

    category = "compilation"
    title = "StreamX Compilation Error"

    categories = [
        (
            "backend required",
            "backend_required",
            "Backend Required"
        ),
        (
            "browser restriction",
            "browser_restriction",
            "Browser Restriction"
        ),
        (
            "unsupported library",
            "unsupported_library",
            "Unsupported Library"
        ),
        (
            "planned",
            "planned_library",
            "Library Not Yet Supported"
        ),
        (
            "invalid python syntax",
            "python_syntax",
            "Invalid Python Syntax"
        ),
        (
            "invalid streamlit syntax",
            "streamlit_syntax",
            "Invalid Streamlit Syntax"
        ),
        (
            "circular import",
            "circular_import",
            "Circular Import"
        ),
        (
            "import error",
            "import_error",
            "Import Error"
        )
    ]

    for keyword, code, heading in categories:
        if keyword in lower:
            category = code
            title = heading
            break

    if isinstance(error, SyntaxError):
        category = "python_syntax"
        title = "Invalid Python Syntax"

    file_match = re.search(
        r"File:\s*([^|\n]+)", message
    )

    line_match = re.search(
        r"Line\s*:?\s*(\d+)", message, re.I
    )

    return {
        "category": category,
        "title": title,
        "message": message,
        "file": (
            file_match.group(1).strip()
            if file_match else None
        ),
        "line": (
            int(line_match.group(1))
            if line_match else getattr(error, "lineno", None)
        )
    }

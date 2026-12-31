import re


def classify_compilation_error(error):
    message = str(error).strip()
    lower = message.lower()

    category = "compilation"
    title = "ViewBolt Compilation Error"

    categories = [
        (
            "native extension unsupported",
            "native_extension",
            "Native Library Not Supported"
        ),
        (
            "wildcard imports not supported",
            "unsupported_import",
            "Import Syntax Not Supported"
        ),
        (
            "starred arguments not supported",
            "unsupported_arguments",
            "Operation Not Supported"
        ),
        (
            "dynamic keyword arguments not supported",
            "unsupported_arguments",
            "Operation Not Supported"
        ),
        (
            "missing package sources",
            "missing_package",
            "Python Package Unavailable"
        ),
        (
            "no python sources",
            "missing_package",
            "Python Package Unavailable"
        ),
        (
            "no package metadata was found",
            "missing_dependency",
            "Python Dependency Missing"
        ),
        (
            "conflicting import",
            "dependency_conflict",
            "Python Dependency Conflict"
        ),
        (
            "reserved dependency",
            "dependency_conflict",
            "Python Dependency Conflict"
        ),
        (
            "review dependency",
            "unsupported_dependency",
            "Dependency Not Supported"
        ),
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

    if category == "dependency_conflict":
        dependency = message.split(":")[-1].strip()

        message = (
            f"The dependency '{dependency}' conflicts with "
            "another module or an existing ViewBolt browser "
            "implementation. This package combination is "
            "not supported in this version of ViewBolt. "
            "Consider using a backend alternative. "
            "Error code: SX-110"
        )

    elif category == "native_extension":
        package = message.split(":")[-1].strip()
        message = (
            f"'{package}' requires native extensions that "
            "are not supported in this version of ViewBolt. "
            "Use a compatible alternative or a backend service. "
            "Error code: SX-101"
        )

    elif category in {
        "unsupported_arguments",
        "unsupported_import",
        "unsupported_dependency"
    }:
        message = (
            message + ". This operation is not supported "
            "in this version of ViewBolt. Error code: SX-103"
        )

    elif category in {"missing_package", "missing_dependency"}:
        message = (
            message + ". Check the package installation "
            "and its dependencies. Error code: SX-102"
        )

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

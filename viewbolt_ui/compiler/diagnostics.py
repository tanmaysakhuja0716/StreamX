import sys
import traceback


class ViewBoltCompilationError(Exception):
    pass


def validate_python_source(source, filename):
    try:
        compile(source, str(filename), "exec")

    except SyntaxError as error:
        message = (
            f"Invalid Python Syntax | "
            f"{filename}:{error.lineno or 1}:"
            f"{error.offset or 1} | "
            f"{error.msg}"
        )

        raise ViewBoltCompilationError(message) from error


def print_compilation_error(error, debug=False):
    message = str(error)

    if not debug:
        lines = [
            line.strip()
            for line in message.splitlines()
            if line.strip()
        ]

        relevant = [
            line for line in lines
            if "error" in line.lower()
        ]

        message = " | ".join(
            relevant[-3:] or lines[-3:]
        )

    print(
        f"ViewBolt compilation error: {message}",
        file=sys.stderr,
        flush=True
    )

    if debug:
        traceback.print_exception(
            type(error),
            error,
            error.__traceback__
        )

export function createPythonError(message) {
    const PythonException =
        globalThis.__viewbolt_python_exception;

    if (typeof PythonException === "function") {
        const error = PythonException(String(message));

        error.message = String(message);

        return error;
    }

    return new Error(String(message));
}

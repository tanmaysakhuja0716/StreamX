export function classifyViewBoltError(error, normalized) {

    const raw = String(normalized.message || "");
    const reason = String(error?.pythonMessage || raw);
    const type = String(
        error?.pythonType || normalized.name || ""
    );

    function result(code, title, message) {
        return { code, title, message };
    }

    if (error?.viewboltTitle ||
        error?.name === "ViewBoltValidationError") {
        return null;
    }

    if (/native extension unsupported/i.test(reason)) {
        return result(
            "SX-101",
            "Native Library Not Supported",
            "This library requires native extensions that cannot run through the current ViewBolt browser runtime. Use a backend service instead."
        );
    }

    if (
        type === "ModuleNotFoundError" ||
        type === "ImportError" ||
        /ModuleNotFoundError:|No module named|cannot import name/i.test(reason)
    ) {
        const match = reason.match(
            /No module named ['"]([^'"]+)['"]/i
        );

        return result(
            "SX-102",
            "Python Module Unavailable",
            (match ? "Module '" + match[1] + "' " : "This module ") +
            "could not be loaded. Check its installation, dependencies and browser compatibility."
        );
    }

    if (
        type === "NotImplementedError" ||
        /NotImplementedError|unsupported unary operation|unsupported binary operation|private member access is unsupported|native keyword method routing is unsupported/i.test(reason)
    ) {
        return result(
            "SX-103",
            "Not Supported in This Version of ViewBolt",
            "This operation is currently unavailable in the ViewBolt browser runtime. Try an alternative operation or execute it on your backend."
        );
    }

    if (/Hybrid Python bridge initialization timed out/i.test(raw)) {
        return result(
            "SX-104",
            "Python Runtime Initialization Timed Out",
            "The Python runtime took too long to start. Refresh the application and check package compatibility."
        );
    }

    if (/Hybrid configuration unavailable|Hybrid runtime loading failed/i.test(raw)) {
        return result(
            "SX-105",
            "Application Resources Unavailable",
            "ViewBolt could not load the required runtime files. Check the application build and hosting configuration."
        );
    }

    if (/ViewBolt Python initialization failed/i.test(raw)) {
        return result(
            "SX-106",
            "Python Runtime Initialization Failed",
            "A Python dependency could not be initialized. Check its browser compatibility and installed version."
        );
    }

    if (/Python object released/i.test(reason)) {
        return result(
            "SX-107",
            "Python Object Unavailable",
            "This Python object is no longer available. Recreate it before using it again."
        );
    }

    if (/DataCloneError/i.test(type + " " + reason)) {
        return result(
            "SX-108",
            "Object Cannot Be Copied",
            "This object cannot be copied by the browser. Check the values passed to caching or storage operations."
        );
    }

    if (
        error?.zeroDivision ||
        /ZeroDivisionError|division by zero/i.test(type + " " + reason)
    ) {
        return result(
            "SX-201",
            "Division by Zero",
            "Check that the denominator is not zero before performing the calculation."
        );
    }

    if (/Too many consecutive reruns/i.test(reason)) {
        return result(
            "SX-202",
            "Too Many Reruns",
            "Check your st.rerun() conditions to prevent an infinite rerun loop."
        );
    }

    const pythonType = type.replace(/^py_/, "");

    const errorTypes = {
        TypeError: ["SX-203", "Invalid Data Type"],
        ValueError: ["SX-204", "Invalid Value"],
        KeyError: ["SX-205", "Dictionary Key Not Found"],
        IndexError: ["SX-206", "Index Out of Range"],
        AttributeError: ["SX-207", "Attribute Not Found"],
        NameError: ["SX-208", "Variable Not Defined"],
        OverflowError: ["SX-209", "Numeric Overflow"],
        AssertionError: ["SX-210", "Assertion Failed"],
        RecursionError: ["SX-211", "Recursion Limit Exceeded"]
    };

    if (/JavascriptError:|Invalid escape in identifier/i.test(raw)
        && /VFS\.|viewbolt_python_bridge/.test(raw)) {
        return result(
            "SX-109",
            "Python Compatibility Error",
            "This Python operation could not be executed by the current ViewBolt runtime. Check package compatibility or use a backend alternative."
        );
    }

    // A JS exception can originate in an adapter. Only give application
    // hints when a frame maps to this build. Preserve the actual error type.
    if (normalized.pythonFrames?.length && !error?.pythonType) {
        if (type === "ReferenceError") {
            return result("SX-212", "Name Unavailable at Runtime",
                "Check the variable spelling, imports and assignment order on this line.");
        }
        if (type === "TypeError" && /is not a function|is not callable/i.test(raw)) {
            return result("SX-213", "Value Is Not Callable",
                "Check the function or method name and the type of the value being called.");
        }
        if (type === "TypeError" &&
            /cannot (read|set) propert(?:y|ies) (of|on) (undefined|null)|(undefined|null) is not an object/i.test(raw)) {
            return result("SX-214", "Value Unavailable",
                "Check the value before accessing its attributes or methods. It may be missing or None.");
        }
        if (type === "RangeError" && /maximum call stack size exceeded/i.test(raw)) {
            return result("SX-215", "Call Stack Limit Reached",
                "Check for a recursive function or a callback that calls itself.");
        }
    }

    if (Object.prototype.hasOwnProperty.call(errorTypes, pythonType)) {
        const [code, title] = errorTypes[pythonType];

        const detail = String(
            error?.pythonMessage || normalized.message || ""
        ).trim();

        const internal =
            /Traceback|VFS\.|viewbolt_python_bridge|__BRYTHON__|https?:\/\/|file:\/\//i.test(detail)
            || detail.includes("\n")
            || detail.length > 250;

        return result(
            code,
            title,
            !internal && detail
                ? detail
                : "Check the corresponding operation in your application code."
        );
    }

    return result(
        "SX-999",
        "Application Could Not Complete",
        "An unexpected error occurred while running the application. Check the application code or enable debug mode for technical details."
    );
}

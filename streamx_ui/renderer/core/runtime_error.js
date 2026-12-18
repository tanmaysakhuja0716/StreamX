import { classifyStreamXError } from './friendly_errors.js';
import { debug } from '../debug_config.js';
import { reportError, normalizeError } from './diagnostics.js';

export function renderRuntimeError(error) {
    reportError(
        error,
        error?.name === "StreamXValidationError"
            ? "validation"
            : "runtime"
    );

    const wrapper = document.createElement("div");
    const heading = document.createElement("strong");
    const message = document.createElement("div");

    Object.assign(wrapper.style, {
        background: "rgba(255, 75, 75, 0.10)",
        border: "1px solid rgba(255, 75, 75, 0.35)",
        borderRadius: "8px",
        padding: "16px",
        margin: "12px 0",
        color: "#ff4b4b",
        overflowWrap: "anywhere"
    });

    heading.textContent =
        error?.streamxTitle ||
        (
            error?.name === "StreamXValidationError"
                ? "Invalid Streamlit Syntax"
                : "StreamX Runtime Error"
        );

    const normalized = normalizeError(error);

    const exceptionName =
        normalized.name === "py_TypeError"
            ? "TypeError"
            : normalized.name;

    const showName =
        !error?.streamxTitle &&
        error?.name !== "StreamXValidationError" &&
        exceptionName &&
        exceptionName !== "Error";

    message.textContent =
        showName &&
        !normalized.message.startsWith(exceptionName + ":")
            ? exceptionName + ": " + normalized.message
            : normalized.message;

    message.style.marginTop = "8px";
    message.style.whiteSpace = "pre-wrap";

    const friendly = classifyStreamXError(error, normalized);

    if (friendly) {
        heading.textContent = friendly.title;
        message.textContent = friendly.message;

        const code = document.createElement("div");

        code.textContent = "Error code: " + friendly.code;

        Object.assign(code.style, {
            marginTop: "12px",
            fontSize: "12px",
            opacity: "0.8",
            fontFamily: "monospace"
        });

        wrapper.setAttribute("role", "alert");
        wrapper.append(heading, message, code);

        if (debug) {
            console.error(
                "[StreamX " + friendly.code + "]",
                error
            );
        }

        return wrapper;
    }

    wrapper.append(heading, message);

    return wrapper;
}

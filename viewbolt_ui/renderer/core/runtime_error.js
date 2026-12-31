import { classifyViewBoltError } from './friendly_errors.js';
import { debug } from '../debug_config.js';
import { reportError } from './diagnostics.js';

function locationLabel(frame) {
    const label = frame.kind === "block" ? "Reactive block in" : "File";
    return label + ' "' + frame.file + '", line ' + frame.line;
}

function appendLocation(wrapper, entry) {
    const frames = entry.pythonFrames;
    if (frames.length) {
        const location = document.createElement("pre");
        location.style.whiteSpace = "pre-wrap";
        location.style.margin = "10px 0 0";
        location.textContent = locationLabel(frames[0]);
        wrapper.append(location);
    }
    if (!debug || (!frames.length && !entry.stack)) return;
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    const trace = document.createElement("pre");
    summary.textContent = frames.length ? "Python traceback and browser details" : "Browser details";
    details.style.marginTop = "10px";
    trace.style.whiteSpace = "pre-wrap";
    const lines = [];
    if (frames.length) {
        lines.push("Mapped Python frames (most recent call last)");
        for (const frame of [...frames].reverse()) {
            lines.push("  " + locationLabel(frame));
            if (frame.source) lines.push("    " + frame.source);
        }
    }
    lines.push(entry.name + ": " + entry.message);
    if (entry.stack) lines.push("", "Browser stack", entry.stack);
    trace.textContent = lines.join("\n");
    details.append(summary, trace);
    wrapper.append(details);
}

export function renderRuntimeError(error) {
    const normalized = reportError(
        error,
        error?.name === "ViewBoltValidationError"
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
        error?.viewboltTitle ||
        (
            error?.name === "ViewBoltValidationError"
                ? "Invalid Streamlit Syntax"
                : "ViewBolt Runtime Error"
        );

    const exceptionName =
        normalized.name === "py_TypeError"
            ? "TypeError"
            : normalized.name;

    const showName =
        !error?.viewboltTitle &&
        error?.name !== "ViewBoltValidationError" &&
        exceptionName &&
        exceptionName !== "Error";

    message.textContent =
        showName &&
        !normalized.message.startsWith(exceptionName + ":")
            ? exceptionName + ": " + normalized.message
            : normalized.message;

    message.style.marginTop = "8px";
    message.style.whiteSpace = "pre-wrap";

    const friendly = classifyViewBoltError(error, normalized);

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
        wrapper.append(heading, message);
        appendLocation(wrapper, normalized);
        wrapper.append(code);

        if (debug) {
            console.error(
                "[ViewBolt " + friendly.code + "]",
                error
            );
        }

        return wrapper;
    }

    wrapper.append(heading, message);
    appendLocation(wrapper, normalized);

    return wrapper;
}

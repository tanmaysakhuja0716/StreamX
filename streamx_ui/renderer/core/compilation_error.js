import { renderRuntimeError } from './runtime_error.js';

let currentSignature = null;
let currentPanel = null;

export function showCompilationError(details) {
    if (!details) {
        currentPanel?.remove();
        currentPanel = null;
        currentSignature = null;
        return;
    }

    const signature = JSON.stringify(details);

    if (
        signature === currentSignature &&
        currentPanel?.isConnected
    ) {
        return;
    }

    currentPanel?.remove();

    const error = new Error(details.message);

    error.name = "StreamXCompilationError";
    error.streamxTitle = details.title;

    const panel = renderRuntimeError(error);

    panel.id = "streamx-compilation-error";
    panel.setAttribute("role", "alert");

    const note = document.createElement("div");

    note.textContent =
        "Fix your Python code and save. " +
        "StreamX will automatically recover.";

    note.style.marginTop = "12px";

    panel.append(note);

    const app = document.getElementById("app");

    if (app?.parentNode) {
        app.parentNode.insertBefore(panel, app);
    } else {
        document.body.prepend(panel);
    }

    currentPanel = panel;
    currentSignature = signature;
}

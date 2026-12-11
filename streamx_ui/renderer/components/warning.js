export function renderWarning(element) {
    const warning = document.createElement("div");

    warning.textContent = "⚠️ " + element.label;
    warning.className = "streamx-warning";

    return warning;
}
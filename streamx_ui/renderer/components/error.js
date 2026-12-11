export function renderError(element) {
    const box = document.createElement("div");
    box.className = "streamx-error";
    box.textContent = "✕ " + element.label;
    return box;
}
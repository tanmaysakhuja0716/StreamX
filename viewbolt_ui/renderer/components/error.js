export function renderError(element) {
    const box = document.createElement("div");
    box.className = "viewbolt-error";
    box.textContent = "✕ " + element.label;
    return box;
}
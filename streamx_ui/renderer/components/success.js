export function renderSuccess(element) {
    const box = document.createElement("div");
    box.className = "streamx-success";
    box.textContent = "✓ " + element.label;
    return box;
}
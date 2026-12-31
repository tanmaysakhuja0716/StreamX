export function renderSuccess(element) {
    const box = document.createElement("div");
    box.className = "viewbolt-success";
    box.textContent = "✓ " + element.label;
    return box;
}
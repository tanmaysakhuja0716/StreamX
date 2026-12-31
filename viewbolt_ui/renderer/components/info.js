export function renderInfo(element) {
    const box = document.createElement("div");
    box.className = "viewbolt-info";
    box.textContent = "ⓘ " + element.label;
    return box;
}
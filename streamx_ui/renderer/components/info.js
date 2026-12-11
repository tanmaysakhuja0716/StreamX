export function renderInfo(element) {
    const box = document.createElement("div");
    box.className = "streamx-info";
    box.textContent = "ⓘ " + element.label;
    return box;
}
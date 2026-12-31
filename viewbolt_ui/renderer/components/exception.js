export function renderException(element) {
    const box = document.createElement("pre");

    box.className = "viewbolt-exception";
    box.textContent = element.label;

    return box;
}
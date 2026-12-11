export function renderException(element) {
    const box = document.createElement("pre");

    box.className = "streamx-exception";
    box.textContent = element.label;

    return box;
}
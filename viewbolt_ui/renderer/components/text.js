export function renderText(element) {
    const paragraph = document.createElement("p");
    paragraph.textContent = element.value;
    return paragraph;
}
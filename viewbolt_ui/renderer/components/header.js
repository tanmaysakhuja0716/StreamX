export function renderHeader(element) {
    const heading = document.createElement("h2");
    heading.textContent = element.label;
    return heading;
}
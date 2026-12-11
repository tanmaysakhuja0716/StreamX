export function renderSubheader(element) {
    const heading = document.createElement("h3");
    heading.textContent = element.label;
    return heading;
}
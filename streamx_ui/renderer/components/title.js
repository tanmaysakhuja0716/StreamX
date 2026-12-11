export function renderTitle(element) {
    const heading = document.createElement("h1");
    heading.textContent = element.value;
    return heading;
}
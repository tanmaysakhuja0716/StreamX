export function renderCaption(element) {
    const caption = document.createElement("small");
    caption.textContent = element.label;
    return caption;
}
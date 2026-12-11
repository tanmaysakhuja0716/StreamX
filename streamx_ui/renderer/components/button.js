export function renderButton(element, state) {
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = element.label;
    button.disabled = Boolean(element.disabled);

    return button;
}
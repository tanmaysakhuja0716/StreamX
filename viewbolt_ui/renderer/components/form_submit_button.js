export function renderFormSubmitButton(element, widgetState) {
    const button = document.createElement("button");

    button.type = "submit";
    button.textContent = element.label || "Submit";
    button.className = "viewbolt-form-submit";

    return button;
}
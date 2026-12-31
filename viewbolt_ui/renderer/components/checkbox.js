export function renderCheckbox(element, widgetState) {
    const label = document.createElement("label");
    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.checked = widgetState[element.id] ?? false;

    checkbox.addEventListener("change", () => {
        widgetState[element.id] = checkbox.checked;
    });

    label.append(checkbox, " " + element.label);
    return label;
}
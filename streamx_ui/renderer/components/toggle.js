export function renderToggle(element, state) {
    const label = document.createElement("label");
    const input = document.createElement("input");

    input.type = "checkbox";
    input.checked = state[element.id] ?? false;

    input.addEventListener("change", () => {
        state[element.id] = input.checked;
    });

    label.append(input, " " + element.label);
    return label;
}
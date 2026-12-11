export function renderColorPicker(element, state) {
    const wrapper = document.createElement("div");
    const label = document.createElement("label");
    const input = document.createElement("input");

    label.textContent = element.label;
    input.type = "color";
    input.value = state[element.id] ?? "#000000";

    input.addEventListener("input", () => {
        state[element.id] = input.value;
    });

    wrapper.append(label, input);
    return wrapper;
}
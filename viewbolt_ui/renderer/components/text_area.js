export function renderTextArea(element, state) {
    const wrapper = document.createElement("div");
    const label = document.createElement("label");
    const input = document.createElement("textarea");

    label.textContent = element.label;
    input.value = state[element.id] ?? "";

    input.addEventListener("input", () => {
        state[element.id] = input.value;
    });

    wrapper.append(label, input);
    return wrapper;
}
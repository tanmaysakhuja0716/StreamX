export function renderTimeInput(element, state) {
    const wrapper = document.createElement("div");
    const label = document.createElement("label");
    const input = document.createElement("input");

    label.textContent = element.label;

    input.type = "time";
    input.step = element.step ?? 900;
    input.value = state[element.id] ?? "";
    input.style.width = "100%";

    input.addEventListener("change", event => {
        if (!input.checkValidity()) {
            input.reportValidity();
            event.stopPropagation();
            return;
        }

        state[element.id] = input.value || null;
    });

    wrapper.append(label, input);

    return wrapper;
}

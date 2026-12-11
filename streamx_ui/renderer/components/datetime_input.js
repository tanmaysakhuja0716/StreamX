export function renderDatetimeInput(element, state) {
    const wrapper = document.createElement("div");
    const label = document.createElement("label");
    const input = document.createElement("input");

    label.textContent = element.label;

    input.type = "datetime-local";
    input.style.width = "100%";

    input.value = state[element.id] ?? "";
    input.disabled = Boolean(element.disabled);
    input.step = element.step ?? 60;

    if (element.min != null) {
        input.min = element.min;
    }

    if (element.max != null) {
        input.max = element.max;
    }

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

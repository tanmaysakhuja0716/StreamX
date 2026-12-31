export function renderDateInput(element, state) {
    const wrapper = document.createElement("div");
    const label = document.createElement("label");

    label.textContent = element.label;
    wrapper.appendChild(label);

    const value = state[element.id];

    const multiple = Array.isArray(value);

    const values = multiple
        ? [value[0] ?? "", value[1] ?? ""]
        : [value ?? ""];

    const inputs = [];

    values.forEach((current, index) => {
        const input = document.createElement("input");

        input.type = "date";
        input.value = current;
        input.style.width = "100%";

        if (element.min != null) {
            input.min = element.min;
        }

        if (element.max != null) {
            input.max = element.max;
        }

        if (multiple) {
            input.setAttribute(
                "aria-label",
                index === 0 ? "Start date" : "End date"
            );
        }

        input.addEventListener("change", event => {
            if (!input.checkValidity()) {
                input.reportValidity();
                event.stopPropagation();
                return;
            }

            const next = [...values];
            next[index] = input.value;

            if (
                multiple &&
                next[0] &&
                next[1] &&
                next[0] > next[1]
            ) {
                input.value = values[index];
                event.stopPropagation();
                return;
            }

            values[index] = input.value;

            state[element.id] = multiple
                ? values.filter(Boolean)
                : input.value || null;
        });

        inputs.push(input);
        wrapper.appendChild(input);
    });

    return wrapper;
}

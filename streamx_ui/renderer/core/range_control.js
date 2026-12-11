export function createRangeControl({
    min,
    max,
    step,
    value,
    format = String,
    onInput
}) {
    const wrapper = document.createElement("div");
    const output = document.createElement("span");

    const multiple = Array.isArray(value);

    const values = multiple
        ? [...value]
        : [value];

    const controls = [];

    function refresh() {
        output.textContent = values.map(format).join(" – ");
    }

    values.forEach((current, index) => {
        const input = document.createElement("input");

        input.type = "range";
        input.min = min;
        input.max = max;
        input.step = step;
        input.value = current;
        input.style.width = "100%";

        input.addEventListener("input", () => {
            let next = Number(input.value);

            if (multiple) {
                next = index === 0
                    ? Math.min(next, values[1])
                    : Math.max(next, values[0]);
            }

            values[index] = next;
            input.value = next;

            onInput(
                multiple ? [...values] : values[0]
            );

            refresh();
        });

        controls.push(input);
        wrapper.appendChild(input);
    });

    wrapper.appendChild(output);

    refresh();

    return wrapper;
}

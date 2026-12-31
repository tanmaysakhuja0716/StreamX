import { optionLabel } from "../core/selection.js";
import { createRangeControl } from "../core/range_control.js";

export function renderSelectSlider(element, state) {
    const wrapper = document.createElement("div");
    const label = document.createElement("label");

    const options = element.options ?? [];

    label.textContent = element.label;

    const value = state[element.id];

    const toIndex = item =>
        Math.max(0, options.indexOf(item));

    const indexes = Array.isArray(value)
        ? value.map(toIndex)
        : toIndex(value);

    const control = createRangeControl({
        min: 0,
        max: Math.max(0, options.length - 1),
        step: 1,
        value: indexes,

        format(index) {
            return options.length
                ? optionLabel(element, options[index])
                : "";
        },

        onInput(next) {
            state[element.id] = Array.isArray(next)
                ? next.map(index => options[index])
                : options[next];
        }
    });

    if (!options.length) {
        control.querySelectorAll("input").forEach(input => {
            input.disabled = true;
        });
    }

    wrapper.append(label, control);

    return wrapper;
}

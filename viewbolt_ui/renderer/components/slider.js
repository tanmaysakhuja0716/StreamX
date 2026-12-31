import { createRangeControl } from "../core/range_control.js";

export function renderSlider(element, state) {
    const wrapper = document.createElement("div");
    const label = document.createElement("label");

    label.textContent = element.label;

    const value = state[element.id] ?? element.min;

    const decimal = [
        element.min,
        element.max,
        ...(Array.isArray(value) ? value : [value])
    ].some(v => !Number.isInteger(Number(v)));

    const control = createRangeControl({
        min: element.min,
        max: element.max,
        step: element.step ?? (decimal ? 0.01 : 1),
        value,

        onInput(next) {
            state[element.id] = next;
        }
    });

    wrapper.append(label, control);

    return wrapper;
}

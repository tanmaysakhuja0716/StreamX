import { optionLabel } from "../core/selection.js";

export function renderRadio(element, state) {
    const wrapper = document.createElement("div");
    const heading = document.createElement("label");
    const group = document.createElement("div");

    heading.textContent = element.label;

    Object.assign(group.style, {
        display: "flex",
        flexDirection: element.horizontal ? "row" : "column",
        flexWrap: "wrap",
        gap: "12px"
    });

    element.options.forEach((option, index) => {
        const label = document.createElement("label");
        const input = document.createElement("input");

        input.type = "radio";
        input.name = element.id;
        input.value = String(index);
        input.checked = state[element.id] === option;

        input.addEventListener("change", () => {
            state[element.id] = option;
        });

        label.append(
            input,
            " " + optionLabel(element, option)
        );

        group.appendChild(label);
    });

    wrapper.append(heading, group);

    return wrapper;
}
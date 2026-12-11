export function renderNumberInput(element, state) {
    const wrapper = document.createElement("div");
    const label = document.createElement("label");
    const input = document.createElement("input");

    label.textContent = element.label;

    input.type = "number";
    input.value = state[element.id] === null
        ? ""
        : state[element.id] ?? 0;
    input.disabled = Boolean(element.disabled);

    const error = document.createElement("small");
    error.style.color = "#ff4b4b";
    error.style.display = "none";

    const allowEmpty = state[element.id] === null ||
        element.value === null;

    function validate(commit = false) {
        if (input.value === "") {
            if (!allowEmpty || input.validity.badInput) {
                if (commit) {
                    input.value = state[element.id] ?? "";
                }
                return false;
            }

            state[element.id] = null;

            input.style.borderColor = "";
            input.setAttribute("aria-invalid", "false");

            error.textContent = "";
            error.style.display = "none";

            return true;
        }

        const value = input.valueAsNumber;

        const min = input.min !== ""
            ? Number(input.min)
            : -Infinity;

        const max = input.max !== ""
            ? Number(input.max)
            : Infinity;

        let message = "";

        if (!Number.isFinite(value)) {
            message = "Enter a valid number";
        } else if (value < min) {
            message = `Value must be at least ${min}`;
        } else if (value > max) {
            message = `Value must be at most ${max}`;
        }

        input.style.borderColor = message ? "#ff4b4b" : "";
        input.setAttribute("aria-invalid", String(Boolean(message)));

        error.textContent = message;
        error.style.display = message ? "block" : "none";

        if (message) return false;

        state[element.id] = value;

        return true;
    }

    input.addEventListener("input", () => validate(false));

    input.addEventListener("change", event => {
        if (!validate(true)) {
            event.stopPropagation();
        }
    });

    wrapper.append(label, input, error);

    return wrapper;
}
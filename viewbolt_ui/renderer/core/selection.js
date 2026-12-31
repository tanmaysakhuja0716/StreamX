export function optionLabel(element, option) {
    if (typeof element.format_func === "function") {
        return String(element.format_func(option));
    }

    return String(option);
}

export function renderSelection(element, state, multiple = false) {
    const wrapper = document.createElement("div");
    const label = document.createElement("label");
    const select = document.createElement("select");

    const options = element.options ?? [];

    wrapper.className = "viewbolt-widget";
    label.textContent = element.label;
    select.multiple = multiple;
    select.disabled = Boolean(element.disabled) ||
        options.length === 0;

    if (multiple) {
        select.className = "viewbolt-multiselect";
    }

    if (
        !multiple &&
        !options.includes(state[element.id])
    ) {
        const placeholder = document.createElement("option");

        placeholder.value = "";
        placeholder.textContent =
            element.placeholder ??
            (options.length === 0
                ? "No options to select"
                : "Choose an option");

        placeholder.disabled = true;
        select.appendChild(placeholder);
    }

    options.forEach((option, index) => {
        const item = document.createElement("option");

        item.value = String(index);
        item.textContent = optionLabel(element, option);

        if (multiple) {
            item.selected = (state[element.id] ?? [])
                .includes(option);
        }

        select.appendChild(item);
    });

    if (!multiple) {
        const index = options.indexOf(state[element.id]);

        select.value = index < 0 ? "" : String(index);
    }

    select.addEventListener("change", () => {
        if (multiple) {
            const selected = [...select.selectedOptions]
                .map(item => options[Number(item.value)]);

            if (
                element.max_selections != null &&
                selected.length > element.max_selections
            ) {
                for (const item of select.options) {
                    item.selected = (state[element.id] ?? [])
                        .includes(options[Number(item.value)]);
                }

                select.title =
                    `Maximum ${element.max_selections} selections`;

                return;
            }

            state[element.id] = selected;
        } else {
            state[element.id] = select.value === ""
                ? null
                : options[Number(select.value)];
        }
    });

    wrapper.append(label, select);

    return wrapper;
}

export function renderChoiceButtons(element, state, kind) {
    const wrapper = document.createElement("div");
    const label = document.createElement("label");
    const buttons = document.createElement("div");

    const multiple = element.selection_mode === "multi";

    wrapper.className = "viewbolt-widget";
    label.textContent = element.label;

    buttons.className = kind === "pills"
        ? "viewbolt-pills"
        : "viewbolt-segmented";

    const options = element.options ?? [];

    function refresh() {
        [...buttons.children].forEach((button, index) => {
            const option = options[index];

            const active = multiple
                ? (state[element.id] ?? []).includes(option)
                : state[element.id] === option;

            button.classList.toggle("active", active);

            button.setAttribute(
                "aria-pressed",
                String(active)
            );
        });
    }

    options.forEach(option => {
        const button = document.createElement("button");

        button.type = "button";
        button.textContent = optionLabel(element, option);

        if (kind === "pills") {
            button.className = "viewbolt-pill";
        }

        button.addEventListener("click", () => {
            if (multiple) {
                const selected = state[element.id] ?? [];

                state[element.id] = selected.includes(option)
                    ? selected.filter(item => item !== option)
                    : [...selected, option];
            } else {
                state[element.id] =
                    state[element.id] === option
                        ? null
                        : option;
            }

            refresh();
        });

        buttons.appendChild(button);
    });

    refresh();

    wrapper.append(label, buttons);

    return wrapper;
}
export function renderInput(element, widgetState) {
    const wrapper = document.createElement("div");

    const label = document.createElement("label");
    label.textContent = element.label;

    const input = document.createElement("input");

    const isPassword = element.input_type === "password";

    input.type = isPassword ? "password" : "text";
    input.value = widgetState[element.id] ?? "";
    input.disabled = Boolean(element.disabled);

    input.addEventListener("input", () => {
        widgetState[element.id] = input.value;
    });

    wrapper.appendChild(label);

    if (isPassword) {
        const field = document.createElement("div");

        field.style.position = "relative";
        field.style.width = "100%";

        input.style.width = "100%";
        input.style.paddingRight = "44px";
        input.style.boxSizing = "border-box";

        const eye = document.createElement("button");

        eye.type = "button";
        eye.disabled = Boolean(element.disabled);
        eye.title = "Show password";
        eye.setAttribute("aria-label", "Show password");

        Object.assign(eye.style, {
            position: "absolute",
            right: "10px",
            top: "calc(50% + 3px)",
            transform: "translateY(-50%)",
            background: "transparent",
            border: "none",
            padding: "4px",
            cursor: "pointer",
            color: "inherit",
            display: "flex",
            alignItems: "center"
        });

        const eyeOpen = `
            <svg width="20" height="20" viewBox="0 0 24 24"
                 fill="none" stroke="currentColor"
                 stroke-width="1.7" stroke-linecap="round"
                 stroke-linejoin="round">
                <path d="M2 12s3.5-7 10-7 10 7 10 7
                         -3.5 7-10 7-10-7-10-7Z"/>
                <circle cx="12" cy="12" r="3"/>
            </svg>
        `;

        const eyeClosed = `
            <svg width="20" height="20" viewBox="0 0 24 24"
                 fill="none" stroke="currentColor"
                 stroke-width="1.7" stroke-linecap="round"
                 stroke-linejoin="round">
                <path d="M3 3l18 18"/>
                <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/>
                <path d="M9.9 5.2A11 11 0 0 1 12 5
                         c6.5 0 10 7 10 7
                         a17 17 0 0 1-3 3.8"/>
                <path d="M6.5 6.5C3.5 8.5 2 12 2 12
                         s3.5 7 10 7a11 11 0 0 0 5.5-1.5"/>
            </svg>
        `;

        eye.innerHTML = eyeOpen;

        eye.addEventListener("mousedown", event => {
            event.preventDefault();
        });

        eye.addEventListener("click", event => {
            event.preventDefault();
            event.stopPropagation();

            const show = input.type === "password";

            input.type = show ? "text" : "password";
            eye.innerHTML = show ? eyeClosed : eyeOpen;

            eye.title = show
                ? "Hide password"
                : "Show password";

            eye.setAttribute("aria-label", eye.title);
        });

        field.append(input, eye);
        wrapper.appendChild(field);

    } else {
        wrapper.appendChild(input);
    }

    return wrapper;
}
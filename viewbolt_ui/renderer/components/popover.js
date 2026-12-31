export function renderPopover(element, state, renderChildren) {
    const wrapper = document.createElement("div");
    const button = document.createElement("button");
    const content = document.createElement("div");

    const key = `__popover__:${element.id}`;

    wrapper.className = "viewbolt-popover";

    button.type = "button";

    button.textContent = element.icon
        ? `${element.icon} ${element.label}`
        : element.label;

    const chevron = document.createElementNS(
        "http://www.w3.org/2000/svg", "svg"
    );

    chevron.setAttribute("width", "16");
    chevron.setAttribute("height", "16");
    chevron.setAttribute("viewBox", "0 0 24 24");
    chevron.setAttribute("fill", "none");
    chevron.setAttribute("stroke", "currentColor");
    chevron.setAttribute("stroke-width", "2");
    chevron.setAttribute("stroke-linecap", "round");
    chevron.setAttribute("stroke-linejoin", "round");
    chevron.setAttribute("aria-hidden", "true");

    const path = document.createElementNS(
        "http://www.w3.org/2000/svg", "path"
    );

    path.setAttribute("d", "m6 9 6 6 6-6");

    chevron.appendChild(path);
    chevron.style.flexShrink = "0";
    chevron.style.transition = "transform 150ms ease";

    button.style.display = "inline-flex";
    button.style.alignItems = "center";
    button.style.gap = "8px";

    button.appendChild(chevron);

    button.disabled = Boolean(element.disabled);
    button.title = element.help ?? "";

    content.className = "viewbolt-popover-content";

    function setOpen(value) {
        state[key] = value;
        content.hidden = !value;
        chevron.style.transform = value
            ? "rotate(180deg)"
            : "rotate(0deg)";

        button.setAttribute("aria-expanded", String(value));
    }

    setOpen(Boolean(state[key]) && !element.disabled);

    renderChildren(element.children || [], content);

    button.addEventListener("click", () => {
        setOpen(content.hidden);
    });

    wrapper.addEventListener("focusout", () => {
        setTimeout(() => {
            if (
                wrapper.isConnected &&
                !wrapper.contains(document.activeElement)
            ) {
                setOpen(false);
            }
        }, 0);
    });

    wrapper.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            setOpen(false);
            button.focus();
        }
    });

    wrapper.append(button, content);

    return wrapper;
}

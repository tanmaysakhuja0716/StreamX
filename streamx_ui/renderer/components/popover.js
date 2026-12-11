export function renderPopover(element, state, renderChildren) {
    const wrapper = document.createElement("div");
    const button = document.createElement("button");
    const content = document.createElement("div");

    const key = `__popover__:${element.id}`;

    wrapper.className = "streamx-popover";

    button.type = "button";

    button.textContent = element.icon
        ? `${element.icon} ${element.label}`
        : element.label;

    button.disabled = Boolean(element.disabled);
    button.title = element.help ?? "";

    content.className = "streamx-popover-content";

    function setOpen(value) {
        state[key] = value;
        content.hidden = !value;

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

export function updateStatus(wrapper, options = {}) {
    const summary = wrapper.querySelector("summary");

    if (options.label !== undefined) {
        wrapper.dataset.statusLabel = options.label;
    }

    if (options.state !== undefined) {
        const valid = ["running", "complete", "error"];

        if (!valid.includes(options.state)) {
            throw new Error("Invalid status state");
        }

        wrapper.dataset.statusState = options.state;
    }

    if (options.expanded !== undefined) {
        wrapper.open = Boolean(options.expanded);
    }

    const icons = {
        running: "◌",
        complete: "✓",
        error: "✕"
    };

    const state = wrapper.dataset.statusState ?? "running";

    summary.textContent =
        `${icons[state]} ${wrapper.dataset.statusLabel ?? ""}`;
}

export function renderStatus(element, widgetState, renderChildren) {
    const wrapper = document.createElement("details");
    const summary = document.createElement("summary");
    const content = document.createElement("div");

    wrapper.className = "viewbolt-status";
    content.className = "viewbolt-status-content";

    renderChildren(element.children || [], content);

    wrapper.append(summary, content);

    updateStatus(wrapper, {
        label: element.label,
        state: element.state ?? "running",
        expanded: element.expanded ?? false
    });

    return wrapper;
}

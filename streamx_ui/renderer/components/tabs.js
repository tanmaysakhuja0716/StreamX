export function renderTabs(element, widgetState, renderChildren) {
    const wrapper = document.createElement("div");
    const buttons = document.createElement("div");
    const panels = document.createElement("div");

    wrapper.className = "streamx-tabs";
    buttons.className = "streamx-tab-buttons";
    panels.className = "streamx-tab-panels";

    const tabs = element.tabs || [];
    const stateKey = `__tabs__:${element.id}`;

    let activeIndex = widgetState[stateKey] ?? 0;

    if (activeIndex >= tabs.length || activeIndex < 0) {
        activeIndex = 0;
    }

    tabs.forEach((tab, index) => {
        const button = document.createElement("button");
        const panel = document.createElement("div");

        button.type = "button";
        button.textContent = tab.label;
        button.className = "streamx-tab-button";

        panel.className = "streamx-tab-panel";
        panel.hidden = index !== activeIndex;

        renderChildren(tab.children || [], panel);

        button.classList.toggle(
            "active",
            index === activeIndex
        );

        button.addEventListener("click", () => {
            widgetState[stateKey] = index;

            [...panels.children].forEach((item, i) => {
                item.hidden = i !== index;
            });

            [...buttons.children].forEach((item, i) => {
                item.classList.toggle("active", i === index);
            });
        });

        buttons.appendChild(button);
        panels.appendChild(panel);
    });

    wrapper.append(buttons, panels);

    return wrapper;
}
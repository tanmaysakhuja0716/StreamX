export function renderMetric(element) {
    const wrapper = document.createElement("div");
    const label = document.createElement("div");
    const value = document.createElement("div");

    wrapper.className = "viewbolt-metric";
    label.className = "viewbolt-metric-label";
    value.className = "viewbolt-metric-value";

    label.textContent = element.label ?? "";
    value.textContent = element.value ?? "—";

    if (element.help) {
        label.title = element.help;
    }

    if (element.border) {
        wrapper.classList.add("viewbolt-container-bordered");
    }

    if (typeof element.width === "number") {
        wrapper.style.width = `${element.width}px`;
    }

    if (typeof element.height === "number") {
        wrapper.style.height = `${element.height}px`;
    }

    wrapper.append(label, value);

    if (element.delta != null) {
        const delta = document.createElement("div");

        delta.className = "viewbolt-metric-delta";

        const negative = String(element.delta)
            .trim().startsWith("-");

        const mode = element.delta_color ?? "normal";

        let color = negative ? "#ff4b4b" : "#21c354";

        if (mode === "inverse") {
            color = negative ? "#21c354" : "#ff4b4b";
        }

        if (mode === "off") {
            color = "var(--sx-text)";
        }

        delta.style.color = color;

        delta.textContent =
            `${negative ? "↓" : "↑"} ${element.delta}`;

        wrapper.appendChild(delta);
    }

    return wrapper;
}
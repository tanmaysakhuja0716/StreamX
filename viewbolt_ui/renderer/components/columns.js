export function renderColumns(element, widgetState, renderChildren) {
    const wrapper = document.createElement("div");

    wrapper.className = "viewbolt-columns";

    const columns = element.children || [];

    const gaps = {
        small: "1rem",
        medium: "2rem",
        large: "4rem"
    };

    wrapper.style.display = "grid";

    wrapper.style.gridTemplateColumns = columns
        .map(column => `minmax(0, ${Number(column.ratio) || 1}fr)`)
        .join(" ");

    wrapper.style.gap = element.gap === null
        ? "0"
        : gaps[element.gap] ?? "1rem";

    const alignment = {
        top: "start",
        center: "center",
        bottom: "end"
    };

    wrapper.style.alignItems =
        alignment[element.vertical_alignment] ?? "start";

    if (typeof element.width === "number") {
        wrapper.style.width = `${element.width}px`;
    }

    wrapper.style.maxWidth = "100%";

    columns.forEach(column => {
        const col = document.createElement("div");

        col.className = "viewbolt-column";
        col.style.minWidth = "0";

        if (element.border) {
            col.classList.add("viewbolt-container-bordered");
        }

        renderChildren(column.children || [], col);

        wrapper.appendChild(col);
    });

    return wrapper;
}
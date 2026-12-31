export function renderContainer(element, widgetState, renderChildren) {
    const container = document.createElement("div");

    const showBorder =
        element.border ?? (typeof element.height === "number");

    container.className = showBorder
        ? "viewbolt-container viewbolt-container-bordered"
        : "viewbolt-container";

    const gaps = {
        small: "1rem",
        medium: "2rem",
        large: "4rem"
    };

    container.style.display = "flex";

    container.style.flexDirection = element.horizontal
        ? "row"
        : "column";

    container.style.gap = element.gap === null
        ? "0"
        : gaps[element.gap] ?? "1rem";

    if (element.horizontal) {
        container.style.flexWrap = "wrap";
    }

    const alignment = {
        left: "flex-start",
        center: "center",
        right: "flex-end",
        top: "flex-start",
        bottom: "flex-end",
        distribute: "space-between"
    };

    const horizontal = alignment[element.horizontal_alignment];
    const vertical = alignment[element.vertical_alignment];

    if (element.horizontal) {
        container.style.justifyContent = horizontal ?? "flex-start";
        container.style.alignItems = vertical ?? "flex-start";
    } else {
        container.style.alignItems = horizontal ?? "stretch";
        container.style.justifyContent = vertical ?? "flex-start";
    }

    if (typeof element.height === "number") {
        container.style.height = `${element.height}px`;
        container.style.overflowY = "auto";
    } else if (element.height === "stretch") {
        container.style.flexGrow = "1";
    }

    if (typeof element.width === "number") {
        container.style.width = `${element.width}px`;
    } else if (element.width === "content") {
        container.style.width = "fit-content";
    } else {
        container.style.width = "100%";
    }

    container.style.maxWidth = "100%";
    container.style.boxSizing = "border-box";

    renderChildren(element.children || [], container);

    return container;
}
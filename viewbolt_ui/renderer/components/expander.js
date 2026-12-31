
export function renderExpander(element, widgetState, renderChildren) {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    const content = document.createElement("div");

    details.className = "viewbolt-expander";
    summary.textContent = element.label;
    content.className = "viewbolt-expander-content";

    renderChildren(element.children || [], content);

    details.append(summary, content);

    return details;
}

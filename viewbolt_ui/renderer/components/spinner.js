export function renderSpinner(element, widgetState, renderChildren) {
    const wrapper = document.createElement("div");
    const label = document.createElement("div");
    const content = document.createElement("div");

    wrapper.className = "viewbolt-spinner";
    label.className = "viewbolt-spinner-label";
    content.className = "viewbolt-spinner-content";

    label.textContent = "⏳ " + (element.label || "Loading...");

    renderChildren(element.children || [], content);

    wrapper.append(label, content);

    return wrapper;
}
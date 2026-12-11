export function renderSpinner(element, widgetState, renderChildren) {
    const wrapper = document.createElement("div");
    const label = document.createElement("div");
    const content = document.createElement("div");

    wrapper.className = "streamx-spinner";
    label.className = "streamx-spinner-label";
    content.className = "streamx-spinner-content";

    label.textContent = "⏳ " + (element.label || "Loading...");

    renderChildren(element.children || [], content);

    wrapper.append(label, content);

    return wrapper;
}
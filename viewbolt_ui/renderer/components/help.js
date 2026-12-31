export function renderHelp(element) {
    const wrapper = document.createElement("details");
    const summary = document.createElement("summary");
    const content = document.createElement("p");

    wrapper.className = "viewbolt-help";
    summary.textContent = "Help";
    content.textContent = element.label;

    wrapper.append(summary, content);

    return wrapper;
}
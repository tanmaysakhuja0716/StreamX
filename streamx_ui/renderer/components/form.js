export function renderForm(element, widgetState, renderChildren) {
    const form = document.createElement("form");

    form.className = "streamx-form";

    form.addEventListener("submit", event => {
        event.preventDefault();
    });

    renderChildren(element.children || [], form);

    return form;
}
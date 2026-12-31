export function renderForm(element, widgetState, renderChildren) {
    const form = document.createElement("form");

    form.className = "viewbolt-form";

    form.addEventListener("submit", event => {
        event.preventDefault();
    });

    renderChildren(element.children || [], form);

    return form;
}
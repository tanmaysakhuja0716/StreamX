export function renderDialog(element, widgetState, renderChildren) {
    const dialog = document.createElement("dialog");
    const heading = document.createElement("h2");
    const close = document.createElement("button");
    const content = document.createElement("div");

    dialog.className = "streamx-dialog";
    heading.textContent = element.label;

    close.type = "button";
    close.textContent = "×";
    close.className = "streamx-dialog-close";

    close.addEventListener("click", () => dialog.close());

    content.className = "streamx-dialog-content";

    renderChildren(element.children || [], content);

    dialog.append(heading, close, content);
    document.body.appendChild(dialog);

    dialog.showModal();

    dialog.addEventListener("close", () => dialog.remove());

    return document.createComment("Dialog");
}
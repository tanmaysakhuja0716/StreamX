export function renderHTML(element) {
    const box = document.createElement("div");

    box.className = "viewbolt-html";

    box.innerHTML = DOMPurify.sanitize(
        String(element.value ?? element.label ?? "")
    );

    if (typeof element.width === "number") {
        box.style.width = `${element.width}px`;
    } else if (element.width === "content") {
        box.style.width = "fit-content";
    }

    box.style.maxWidth = "100%";

    return box;
}
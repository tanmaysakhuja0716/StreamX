export function renderLinkButton(element) {
    const link = document.createElement("a");

    link.textContent = element.icon
        ? `${element.icon} ${element.label}`
        : element.label;

    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "viewbolt-link-button";
    link.title = element.help ?? "";

    link.dataset.variant =
        element.type_variant ?? "secondary";

    const url = new URL(element.url, window.location.href);

    if (!["http:", "https:"].includes(url.protocol)) {
        throw new Error("Invalid link URL");
    }

    if (element.disabled) {
        link.setAttribute("aria-disabled", "true");
        link.tabIndex = -1;
    } else {
        link.href = url.href;
    }

    if (element.width === "stretch" || element.use_container_width) {
        link.style.width = "100%";
    } else if (typeof element.width === "number") {
        link.style.width = `${element.width}px`;
    }

    return link;
}

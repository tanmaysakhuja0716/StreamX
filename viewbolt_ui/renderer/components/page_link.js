import { validateURL } from "../core/security.js";

export function renderPageLink(element) {
    const link = document.createElement("a");

    link.className = "viewbolt-page-link";
    link.textContent = element.label;
    link.href = validateURL(element.url, "link");

    return link;
}
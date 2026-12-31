import { validateURL } from "../core/security.js";

export function renderLogo(element) {
    const image = document.createElement("img");

    image.className = "viewbolt-logo";
    image.src = validateURL(element.src, "image");
    image.alt = "Application logo";

    return image;
}
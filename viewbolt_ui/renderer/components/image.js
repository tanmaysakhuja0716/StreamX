import { validateURL } from "../core/security.js";

import { applyMediaWidth } from '../core/media.js';

export function renderImage(element) {
    const wrapper = document.createElement("div");

    wrapper.className = "viewbolt-image-group";

    const sources = Array.isArray(element.src)
        ? element.src
        : [element.src];

    sources.forEach((src, index) => {
        const figure = document.createElement("figure");
        const image = document.createElement("img");

        const caption = Array.isArray(element.caption)
            ? element.caption[index]
            : element.caption ?? element.label;

        image.src = validateURL(src, "image");
        image.alt = caption || "Image";

        applyMediaWidth(image, element);

        figure.appendChild(image);

        if (caption) {
            const text = document.createElement("figcaption");
            text.textContent = caption;
            figure.appendChild(text);
        }

        wrapper.appendChild(figure);
    });

    return wrapper;
}

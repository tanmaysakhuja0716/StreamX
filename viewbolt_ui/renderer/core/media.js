import { validateURL } from "./security.js";

export function applyMediaWidth(node, element) {
    const width = element.width;

    node.style.maxWidth = "100%";

    if (typeof width === "number") {
        node.style.width = `${width}px`;
    } else if (
        width === "stretch" ||
        element.use_container_width
    ) {
        node.style.width = "100%";
    } else if (width === "content") {
        node.style.width = "auto";
    }
}

export function configureMedia(node, element) {
    node.src = validateURL(
        element.src,
        node.tagName.toLowerCase()
    );
    node.controls = true;
    node.autoplay = Boolean(element.autoplay);
    node.loop = Boolean(element.loop);

    node.addEventListener("loadedmetadata", () => {
        if (typeof element.start_time === "number") {
            node.currentTime = element.start_time;
        }
    });

    node.addEventListener("timeupdate", () => {
        if (
            typeof element.end_time === "number" &&
            node.currentTime >= element.end_time
        ) {
            if (element.loop) {
                node.currentTime = element.start_time ?? 0;
            } else {
                node.pause();
            }
        }
    });

    applyMediaWidth(node, element);
}


export function releaseMedia(node) {
    if (!(node instanceof HTMLMediaElement)) return;

    node.pause();

    if (node.srcObject) {
        node.srcObject = null;
    }

    node.removeAttribute("src");

    for (const source of node.querySelectorAll("source")) {
        source.removeAttribute("src");
    }

    node.load();
}

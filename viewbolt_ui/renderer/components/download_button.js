
function sanitizeFilename(value) {
    const name = String(value ?? "download")
        .replace(/[<>:"/\\|?*\x00-\x1F\x7F]/g, "_")
        .replace(/^\.+/, "")
        .replace(/[. ]+$/, "")
        .trim();

    let safe = name
        .replace(/[\u202A-\u202E\u2066-\u2069]/g, "_")
        .replace(/^[. ]+/, "");

    if (/^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)/i.test(safe)) {
        safe = "_" + safe;
    }

    if (safe.length > 180) {
        const extension = safe.match(/\.[a-zA-Z0-9]{1,12}$/)?.[0] || "";
        safe = safe.slice(0, 180 - extension.length) + extension;
    }

    return safe || "download";
}

export function renderDownloadButton(element) {
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = element.icon
        ? `${element.icon} ${element.label}`
        : element.label;

    button.disabled = Boolean(element.disabled);
    button.title = element.help ?? "";
    button.dataset.variant = element.type_variant ?? "secondary";

    if (element.width === "stretch" || element.use_container_width) {
        button.style.width = "100%";
    } else if (typeof element.width === "number") {
        button.style.width = `${element.width}px`;
    }

    button.addEventListener("click", () => {
        const mime = element.mime ??
            (typeof element.data === "string"
                ? "text/plain"
                : "application/octet-stream");

        const blob = new Blob([element.data], {
            type: mime
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = sanitizeFilename(element.file_name);

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    return button;
}

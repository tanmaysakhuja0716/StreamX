export function validateURL(value, type = "link") {
    if (typeof value !== "string" || !value.trim()) {
        throw new Error("Invalid URL");
    }

    let url;

    try {
        url = new URL(value, document.baseURI);
    } catch {
        throw new Error("Invalid URL format");
    }

    if (["http:", "https:"].includes(url.protocol)) {
        return url.href;
    }

    if (type !== "link") {
        if (
            url.protocol === "blob:" &&
            url.origin === window.location.origin
        ) {
            return url.href;
        }

        if (url.protocol === "data:") {
            const allowed = {
                image: /^data:image\/(?:png|jpeg|gif|webp|avif|bmp|x-icon|vnd\.microsoft\.icon);/i,
                audio: /^data:audio\/[a-z0-9.+-]+[;,]/i,
                video: /^data:video\/[a-z0-9.+-]+[;,]/i
            };

            if (allowed[type]?.test(value)) {
                return value;
            }
        }
    }

    throw new Error(
        `Unsafe ${type} URL protocol: ${url.protocol}`
    );
}


export function validateNetworkURL(value, type = "http") {
    if (typeof value !== "string" || !value.trim()) {
        throw new Error("Invalid network URL");
    }

    const url = new URL(value, window.location.href);

    const allowed = type === "websocket"
        ? ["ws:", "wss:"]
        : ["http:", "https:"];

    if (!allowed.includes(url.protocol)) {
        throw new Error("Unsupported network protocol");
    }

    if (url.username || url.password) {
        throw new Error("Embedded URL credentials are not allowed");
    }

    const local = [
        "localhost",
        "127.0.0.1",
        "[::1]"
    ].includes(url.hostname);

    const insecure = ["http:", "ws:"].includes(url.protocol);

    if (
        window.location.protocol === "https:" &&
        insecure &&
        !local
    ) {
        throw new Error("Insecure network connection blocked");
    }

    if (type === "websocket" && url.hash) {
        throw new Error("WebSocket URL fragments are not allowed");
    }

    return url;
}

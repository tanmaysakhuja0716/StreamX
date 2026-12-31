const cache = new Map();

const MAX_ENTRIES = 512;
const MAX_BYTES = 2 * 1024 * 1024;

let cacheBytes = 0;
let hits = 0;
let misses = 0;

function getHTML(source, allowHTML) {
    const key = JSON.stringify([allowHTML, source]);

    if (cache.has(key)) {
        const entry = cache.get(key);

        cache.delete(key);
        cache.set(key, entry);

        hits++;

        return entry.html;
    }

    misses++;

    const content = allowHTML
        ? source
        : source.replace(/</g, "&lt;")
                .replace(/>/g, "&gt;");

    const html = DOMPurify.sanitize(
        marked.parse(content)
    );

    const bytes = (key.length + html.length) * 2;

    if (bytes <= MAX_BYTES) {
        cache.set(key, { html, bytes });

        cacheBytes += bytes;

        while (
            cache.size > MAX_ENTRIES ||
            cacheBytes > MAX_BYTES
        ) {
            const oldest = cache.keys().next().value;
            const entry = cache.get(oldest);

            cacheBytes -= entry.bytes;
            cache.delete(oldest);
        }
    }

    return html;
}

export function renderMarkdown(element) {
    const box = document.createElement("div");

    box.className = "viewbolt-markdown";

    const source = String(element.label ?? "");

    box.innerHTML = getHTML(
        source,
        Boolean(element.unsafe_allow_html)
    );

    return box;
}

export function getMarkdownCacheStats() {
    return {
        entries: cache.size,
        estimated_bytes: cacheBytes,
        hits,
        misses,
        hit_rate: hits + misses
            ? Number(
                (hits / (hits + misses) * 100).toFixed(2)
            )
            : 0
    };
}

export function clearMarkdownCache() {
    cache.clear();

    cacheBytes = 0;
    hits = 0;
    misses = 0;
}

// Dev-only, one module index per active build. Do not match by basename:
// unrelated pages, dependencies and older builds can have identical names.
let modules = new Map();

export function registerPythonLocations(entry, data) {
    modules = new Map();
    if (data?.version !== 1 || !Array.isArray(data.records)) return;
    try {
        for (const [file, spans] of Object.entries(data.modules)) {
            if (!file.endsWith(".js") || /[/:?#\\]/.test(file) || !Array.isArray(spans)) continue;
            const url = new URL(file, entry);
            modules.set(url.href, { spans, records: data.records });
        }
    } catch {
        modules.clear();
    }
}

function locate(address, number) {
    if (!Number.isSafeInteger(number) || number < 1) return;
    const url = new URL(address);
    url.search = url.hash = "";
    const module = modules.get(url.href);
    if (!module) return;
    let low = 0, high = module.spans.length - 1;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        const [start, end, id] = module.spans[mid];
        if (number < start) high = mid - 1;
        else if (number > end) low = mid + 1;
        else {
            const [file, line, kind, source] = module.records[id];
            if (typeof file !== "string" || !Number.isSafeInteger(line) || line < 1 ||
                !["statement", "block"].includes(kind)) return;
            const frame = { file, line, kind };
            if (typeof source === "string") frame.source = source;
            return Object.freeze(frame);
        }
    }
}

export function pythonFrames(error, stack) {
    const frames = [];
    if (!modules.size) return Object.freeze(frames);
    function add(url, number) {
        try {
            const frame = locate(url, Number(number));
            const prev = frames[frames.length - 1];
            if (frame && (prev?.file !== frame.file || prev.line !== frame.line ||
                prev.kind !== frame.kind)) frames.push(frame);
        } catch {
            // Bad stack data must never hide the original exception.
        }
    }
    // WebKit / Firefox use name@URL, Chromium uses "at name (URL)".
    if (typeof stack === "string") {
        for (const raw of stack.split("\n", 150)) {
            const line = raw.trim();
            if (!/^(?:at\s|[^\s]*@|(?:https?|file):\/\/)/.test(line)) continue;
            const match = line.match(/((?:https?|file):\/\/[^\s]+?):(\d+)(?::\d+)?\)?$/);
            if (match) add(match[1], match[2]);
            if (frames.length === 12) break;
        }
    }
    if (!frames.length) {
        try {
            if (error?.sourceURL) add(error.sourceURL, error.line);
            else if (error?.fileName) add(error.fileName, error.lineNumber);
        } catch { /* Some wrapped exceptions reject property reads. */ }
    }
    return Object.freeze(frames);
}

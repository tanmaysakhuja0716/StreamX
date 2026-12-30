// Resolve decoded, app-relative paths. No user-defined regular expressions.
const parameter = /^\{([A-Za-z][A-Za-z0-9_]*)(?::(int|str))?\}$/;
const reserved = new Set(["constructor", "prototype", "toString", "valueOf", "hasOwnProperty"]);

export function validSegment(s) {
    return Boolean(s) && s !== "." && s !== ".." &&
        !/[\/\\?#%\u0000-\u001f\u007f]/.test(s);
}

export function pathParts(path) {
    if (typeof path !== "string" || path.startsWith("//")) return null;
    const clean = path.replace(/^\/|\/$/g, "");
    if (!clean) return [];
    const parts = clean.split("/");
    return parts.every(validSegment) ? parts : null;
}

function compilePath(path) {
    const parts = pathParts(path);
    if (!parts || !path.trim() || (!parts.length && path !== "/")) {
        throw new Error("Invalid page URL path: " + path);
    }
    const names = new Set();
    return parts.map(part => {
        const match = parameter.exec(part);
        if (!match) {
            if (/[{}]/.test(part) || !part.trim()) {
                throw new Error("Invalid page URL segment: " + part);
            }
            return { rank: 2, literal: part };
        }
        const [, name, kind] = match;
        if (reserved.has(name) || names.has(name)) {
            throw new Error("Invalid or repeated route parameter: " + name);
        }
        names.add(name);
        return { rank: kind === "int" ? 1 : 0, name };
    });
}

// Resolve competing templates by the first differing segment.
function compare(a, b) {
    if (a.parts.length !== b.parts.length) return a.parts.length - b.parts.length;
    for (let i = 0; i < a.parts.length; i++) {
        const delta = b.parts[i].rank - a.parts[i].rank;
        if (delta) return delta;
    }
    return 0;
}

export function compileRoutes(pages, home) {
    const seen = new Set();
    return pages.map(page => {
        const pattern = compilePath(page.url_path);
        page.dynamic = pattern.some(part => part.name);
        if (page === home && page.dynamic) {
            throw new Error("Choose a static default page before a dynamic page.");
        }
        if (page !== home && !pattern.length) {
            throw new Error("Only the default page may use /.");
        }
        const parts = page === home ? [] : pattern;
        const signature = JSON.stringify(parts.map(p => p.literal ?? p.rank));
        if (seen.has(signature)) throw new Error("Duplicate page paths: " + page.url_path);
        seen.add(signature);
        page.route = page === home ? "" : page.url_path.replace(/^\/|\/$/g, "");
        return { page, parts };
    }).sort(compare);
}

export function matchRoute(routes, path) {
    const values = pathParts(path);
    if (!values) return null;
    outer: for (const {page, parts} of routes) {
        if (parts.length !== values.length) continue;
        const params = Object.create(null);
        for (let i = 0; i < values.length; i++) {
            const spec = parts[i], value = values[i];
            if (spec.rank === 2) {
                if (spec.literal !== value) continue outer;
            } else if (spec.rank === 1) {
                if (!/^[0-9]+$/.test(value) || !Number.isSafeInteger(Number(value))) continue outer;
                params[spec.name] = Number(value);
            } else {
                params[spec.name] = value;
            }
        }
        return {page, params, path: values.join("/")};
    }
    return null;
}

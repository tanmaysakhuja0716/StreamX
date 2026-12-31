import { pathParts, validSegment } from "./route_patterns.js";

function getBasePath() {
    return new URL(document.baseURI).pathname.replace(/\/+$/g, "");
}

export function readRoute() {
    const base = getBasePath();
    let pathname = window.location.pathname;
    if (base && pathname !== base && !pathname.startsWith(base + "/")) return null;
    pathname = pathname.slice(base.length);
    if (!pathname || pathname === "/") return "";
    if (pathname.startsWith("//")) return null;
    try {
        // Decode separately so %2F can never introduce another route segment.
        const values = pathname.replace(/^\/|\/$/g, "").split("/").map(decodeURIComponent);
        return values.every(validSegment) ? values.join("/") : null;
    } catch {
        return null;
    }
}

export function routeURL(path) {
    const parts = pathParts(path);
    if (!parts) throw new Error("Invalid internal URL path");
    return getBasePath() + "/" + parts.map(encodeURIComponent).join("/");
}

export function navigateRoute(path, replace = false) {
    const url = routeURL(path);
    if (window.location.pathname === url) return false;
    if (replace) {
        window.history.replaceState(null, "", url);
    } else {
        window.history.pushState(null, "", url);
    }
    return true;
}

export function bindRouter(rerun) {
    window.addEventListener("popstate", () => rerun());
}

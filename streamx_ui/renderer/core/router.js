function getBasePath() {
    const pathname = new URL(document.baseURI).pathname;

    return pathname.replace(/\/+$/g, "");
}

export function readRoute() {
    const base = getBasePath();
    let pathname = window.location.pathname;

    if (base && pathname === base) {
        pathname = "";
    } else if (base && pathname.startsWith(base + "/")) {
        pathname = pathname.slice(base.length);
    }

    try {
        return decodeURIComponent(pathname)
            .replace(/^\/+|\/+$/g, "");
    } catch {
        return pathname.replace(/^\/+|\/+$/g, "");
    }
}

export function navigateRoute(path, replace = false) {
    const base = getBasePath();

    const route = String(path ?? "")
        .replace(/^\/+|\/+$/g, "");

    const url = base + "/" + (
        route ? encodeURIComponent(route) : ""
    );

    if (window.location.pathname === url) {
        return false;
    }

    if (replace) {
        window.history.replaceState(null, "", url);
    } else {
        window.history.pushState(null, "", url);
    }

    return true;
}

export function bindRouter(rerun) {
    window.addEventListener("popstate", () => {
        rerun();
    });
}

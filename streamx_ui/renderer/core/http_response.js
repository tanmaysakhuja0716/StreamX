export function responseHeaders(source) {
    const values = Object.fromEntries(source.entries());

    function lookup(name, fallback = null) {
        const key = String(name).toLowerCase();

        return Object.hasOwn(values, key)
            ? values[key]
            : fallback;
    }

    return new Proxy(values, {
        get(target, key, receiver) {
            if (key === "get" || key === "py_get") {
                return lookup;
            }

            if (typeof key === "string") {
                const lower = key.toLowerCase();

                if (Object.hasOwn(target, lower)) {
                    return target[lower];
                }
            }

            return Reflect.get(target, key, receiver);
        },

        has(target, key) {
            if (typeof key === "string") {
                return Object.hasOwn(
                    target,
                    key.toLowerCase()
                );
            }

            return Reflect.has(target, key);
        }
    });
}

export function responseOK(response) {
    return response.status >= 100 &&
           response.status < 400;
}

export function isRedirect(response) {
    return response.headers.has("location") &&
        [301, 302, 303, 307, 308].includes(response.status);
}

export function isPermanentRedirect(response) {
    return response.headers.has("location") &&
        [301, 308].includes(response.status);
}

export function raiseHTTPStatus(response, owner, makeError) {
    const status = response.status;

    if (status === 0) {
        const error = makeError(
            "RequestException",
            "The browser did not expose this HTTP response."
        );

        error.response = owner;
        error.request = owner.request ?? null;
        throw error;
    }

    if (status < 400 || status >= 600) return;

    const category = status < 500
        ? "Client Error"
        : "Server Error";

    const error = makeError(
        "HTTPError",
        `${status} ${category}: ${response.statusText}`
    );

    error.response = owner;
    error.request = owner.request ?? null;
    throw error;
}

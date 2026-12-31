// Resolve each value on access. No cookies, headers, query string or hash exposed.
export const browserContext = Object.freeze({
    get locale() { return globalThis.navigator.language; },
    get timezone() { return Intl.DateTimeFormat().resolvedOptions().timeZone ?? null; },
    get timezone_offset() { return new Date().getTimezoneOffset(); },
    get url() {
        const {origin, pathname} = globalThis.location;
        return origin + pathname;
    },
    get is_embedded() {
        return new URLSearchParams(globalThis.location.search).get('embed') === 'true';
    }
});

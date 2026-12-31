// A same-origin, blank frame gives each bundle its own JS prototypes.
// No application code or HTML is evaluated in this frame.
const { name, ready, fail } = globalThis.__sxLoad;
delete globalThis.__sxLoad;
const imports = {
    requests: () => import("./requests.js"),
    httpx2: () => import("./httpx2.js")
};
imports[name]().then(ready, fail);

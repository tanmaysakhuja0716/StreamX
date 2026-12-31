import { loadHTTP } from '../core/http_adapter.js';
import { debug } from '../debug_config.js';
let initialization = null;

function loadScript(url) {
    return new Promise((resolve, reject) => {
        const script = document.createElement("script");

        script.src = url.href;
        script.onload = resolve;

        script.onerror = () => reject(
            new Error("Hybrid runtime loading failed: " + url)
        );

        document.head.appendChild(script);
    });
}

async function initialize(entry) {
    const entryURL = new URL(entry, document.baseURI);

    const configURL = new URL(
        "hybrid_config.json",
        entryURL
    );

    const response = await fetch(configURL);

    if (!response.ok) {
        throw new Error("Hybrid configuration unavailable");
    }

    const config = await response.json();
    await loadHTTP(config.http_clients || []);

    if (!config.enabled) {
        globalThis.__viewbolt_hybrid = {
            enabled: false,
            modules: []
        };

        return;
    }

    const started = performance.now();

    await loadScript(
        new URL("./brython.js", import.meta.url)
    );

    await loadScript(
        new URL("./brython_stdlib.js", import.meta.url)
    );

    await loadScript(
        new URL("./mutation_sync.js", import.meta.url)
    );

    await loadScript(
        new URL("./object_proxy.js", import.meta.url)
    );

    if (config.packages?.vfs) {
        globalThis.__BRYTHON__.update_VFS(config.packages.vfs);
    }

    const script = document.createElement("script");

    script.type = "text/python";
    script.id = "viewbolt_python_bridge";
    globalThis.__viewbolt_bridge_error = null;

    const wrappedSource = [
        "from browser import window",
        "try:",
        ...config.source.split("\n").map(
            line => "    " + line
        ),
        "except Exception as error:",
        "    window.__viewbolt_bridge_error = type(error).__name__ + ': ' + str(error)",
        debug ? "    raise" : "    pass"
    ].join("\n");

    script.textContent = wrappedSource;

    document.body.appendChild(script);

    globalThis.brython({
        debug: 0,
        ids: ["viewbolt_python_bridge"]
    });

    const deadline = performance.now() + 15000;

    while (
        typeof globalThis.viewbolt_python !== "function"
    ) {

        if (globalThis.__viewbolt_bridge_error) {
            throw new Error(
                "ViewBolt Python initialization failed: " +
                globalThis.__viewbolt_bridge_error
            );
        }

        if (performance.now() > deadline) {
            throw new Error(
                "Hybrid Python bridge initialization timed out"
            );
        }

        await new Promise(
            resolve => setTimeout(resolve, 25)
        );
    }

    globalThis.__viewbolt_hybrid = {
        enabled: true,
        modules: config.modules,
        packages: config.packages?.versions || {},
        initialization_ms: performance.now() - started
    };

    if (debug) console.info(
        "ViewBolt Hybrid Runtime Ready",
        globalThis.__viewbolt_hybrid
    );
}

export function initializeHybrid(entry) {
    if (!initialization) {
        initialization = initialize(entry).catch(error => {
            initialization = null;
            throw error;
        });
    }

    return initialization;
}

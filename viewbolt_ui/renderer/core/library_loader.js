const resources = new Map();
const libraries = new Map();
const statistics = new Map();

function loadResource(path, type = "script") {
    const target = new URL(path, document.baseURI);
    const vendor = new URL("../vendor/", import.meta.url);

    if (
        target.origin !== window.location.origin ||
        !target.pathname.startsWith(vendor.pathname)
    ) {
        return Promise.reject(
            new Error("Unsafe library resource URL")
        );
    }

    const url = target.href;

    if (resources.has(url)) {
        return resources.get(url);
    }

    const promise = new Promise((resolve, reject) => {
        const node = document.createElement(
            type === "style" ? "link" : "script"
        );

        if (type === "style") {
            node.rel = "stylesheet";
            node.href = url;
        } else {
            node.src = url;
            node.async = true;
        }

        node.onload = () => resolve();

        node.onerror = () => {
            node.remove();

            reject(new Error(
                `Failed to load resource: ${path}`
            ));
        };

        document.head.appendChild(node);
    });

    resources.set(url, promise);

    promise.catch(() => {
        resources.delete(url);
    });

    return promise;
}

const definitions = {
    plotly: async () => {
        if (!globalThis.Plotly) {
            await loadResource(
                "vendor/charts/plotly.min.js"
            );
        }

        if (!globalThis.Plotly) {
            throw new Error("Plotly initialization failed");
        }

        return globalThis.Plotly;
    },

    vega: async () => {
        if (!globalThis.vega) {
            await loadResource(
                "vendor/charts/vega.min.js"
            );
        }

        if (!globalThis.vegaLite) {
            await loadResource(
                "vendor/charts/vega-lite.min.js"
            );
        }

        if (!globalThis.vegaEmbed) {
            await loadResource(
                "vendor/charts/vega-embed.min.js"
            );
        }

        if (!globalThis.vegaEmbed) {
            throw new Error("Vega initialization failed");
        }

        return globalThis.vegaEmbed;
    },

    graphviz: async () => {
        if (!globalThis.Viz) {
            await loadResource(
                "vendor/charts/viz.js"
            );
        }

        if (!globalThis.Viz?.instance) {
            throw new Error("Graphviz initialization failed");
        }

        return globalThis.Viz;
    },

    leaflet: async () => {
        await Promise.all([
            loadResource(
                "vendor/leaflet/leaflet.css",
                "style"
            ),

            globalThis.L
                ? Promise.resolve()
                : loadResource(
                    "vendor/leaflet/leaflet.js"
                )
        ]);

        if (!globalThis.L) {
            throw new Error("Leaflet initialization failed");
        }

        return globalThis.L;
    }
};

export function loadLibrary(name) {
    if (libraries.has(name)) {
        const stats = statistics.get(name);

        if (stats) stats.reuses++;

        return libraries.get(name);
    }

    const definition = definitions[name];

    if (
        !Object.hasOwn(definitions, name) ||
        typeof definition !== "function"
    ) {
        return Promise.reject(
            new Error(`Unknown library: ${name}`)
        );
    }

    const started = performance.now();

    const stats = {
        status: "loading",
        load_ms: null,
        reuses: 0
    };

    statistics.set(name, stats);

    const promise = Promise.resolve()
        .then(definition)
        .then(result => {
            stats.status = "loaded";

            stats.load_ms = Number(
                (performance.now() - started).toFixed(2)
            );

            return result;
        })
        .catch(error => {
            stats.status = "failed";
            stats.error = error.message;

            libraries.delete(name);

            throw error;
        });

    libraries.set(name, promise);

    return promise;
}

export function getLibraryStats() {
    return {
        loaded: [...statistics.entries()]
            .filter(([, value]) =>
                value.status === "loaded")
            .map(([name]) => name),

        libraries: Object.fromEntries(
            [...statistics.entries()].map(
                ([name, value]) => [name, { ...value }]
            )
        ),

        resources: resources.size
    };
}

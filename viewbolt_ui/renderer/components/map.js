import { loadLibrary } from "../core/library_loader.js";
function normalizePoints(data, latitude, longitude) {
    if (!data) return [];

    let rows = [];

    if (Array.isArray(data)) {
        rows = data;
    } else if (typeof data === "object") {
        const latitudes = data[latitude] ??
            data.lat ?? data.latitude;

        const longitudes = data[longitude] ??
            data.lon ?? data.lng ?? data.longitude;

        if (
            Array.isArray(latitudes) &&
            Array.isArray(longitudes)
        ) {
            rows = latitudes.map((lat, i) => ({
                lat,
                lon: longitudes[i]
            }));
        } else {
            rows = [data];
        }
    }

    return rows.map(row => {
        if (Array.isArray(row)) {
            return {
                lat: Number(row[0]),
                lon: Number(row[1])
            };
        }

        return {
            lat: Number(
                row[latitude] ??
                row.lat ??
                row.latitude
            ),
            lon: Number(
                row[longitude] ??
                row.lon ??
                row.lng ??
                row.longitude
            ),
            label: row.name ?? row.label ?? "",
            source: row
        };
    }).filter(point =>
        Number.isFinite(point.lat) &&
        Number.isFinite(point.lon) &&
        Math.abs(point.lat) <= 90 &&
        Math.abs(point.lon) <= 180
    );
}

function resolveColor(value, fallback) {
    if (typeof value === "string") return value;

    if (Array.isArray(value) && value.length >= 3) {
        return `rgb(${value.slice(0, 3).join(",")})`;
    }

    return fallback;
}

export function renderMap(element) {
    const wrapper = document.createElement("div");

    wrapper.className = "viewbolt-map";
    wrapper.style.width = "100%";
    wrapper.style.height =
        `${Number(element.height) || 400}px`;

    if (typeof element.width === "number") {
        wrapper.style.width = `${element.width}px`;
        wrapper.style.maxWidth = "100%";
    }

    const points = normalizePoints(
        element.data,
        element.latitude ?? "lat",
        element.longitude ?? "lon"
    );

    let map = null;
    let resizeObserver = null;
    let frame = null;
    let timer = null;
    let started = false;
    let disposed = false;

    const observer = new MutationObserver(() => {
        if (!started) {
            if (wrapper.isConnected) start();
            return;
        }

        if (!wrapper.isConnected) cleanup();
    });

    function cleanup() {
        if (disposed) return;
        disposed = true;

        if (timer !== null) {
            clearTimeout(timer);
            timer = null;
        }

        if (frame !== null) {
            cancelAnimationFrame(frame);
            frame = null;
        }

        resizeObserver?.disconnect();
        observer.disconnect();

        if (map) {
            map.remove();
            map = null;
        }
    }

    async function initialize() {
        if (!wrapper.isConnected) return;

        try {
            await loadLibrary("leaflet");
        } catch (error) {
            if (wrapper.isConnected) {
                wrapper.textContent = error.message;
            }

            cleanup();
            return;
        }

        if (disposed || !wrapper.isConnected) {
            cleanup();
            return;
        }

        const L = globalThis.L;

        map = L.map(wrapper, {
            scrollWheelZoom: false
        });

        L.tileLayer(
            "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                maxZoom: 19,
                attribution:
                    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }
        ).addTo(map);

        const bounds = [];

        points.forEach(point => {
            const coordinates = [
                point.lat,
                point.lon
            ];

            const color = resolveColor(
                point.source?.[element.color] ??
                element.color,
                "#ff4b4b"
            );

            const size = Number(
                point.source?.[element.size] ??
                element.size
            );

            const marker = L.circleMarker(
                coordinates,
                {
                    radius: Number.isFinite(size) && size > 0
                        ? Math.min(size, 50)
                        : 7,
                    color,
                    fillColor: color,
                    fillOpacity: 0.75,
                    weight: 1
                }
            ).addTo(map);

            const tooltip = document.createElement("div");

            tooltip.textContent = point.label ||
                `${point.lat}, ${point.lon}`;

            marker.bindTooltip(tooltip);

            bounds.push(coordinates);
        });

        if (bounds.length === 0) {
            map.setView([20, 0], element.zoom ?? 2);
        } else if (bounds.length === 1) {
            map.setView(bounds[0], element.zoom ?? 12);
        } else {
            map.fitBounds(bounds, {
                padding: [30, 30],
                maxZoom: 15
            });

            if (element.zoom != null) {
                map.setZoom(element.zoom);
            }
        }

        resizeObserver = new ResizeObserver(() => {
            map?.invalidateSize();
        });

        resizeObserver.observe(wrapper);

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    function start() {
        if (
            started ||
            disposed ||
            !wrapper.isConnected
        ) return;

        started = true;

        clearTimeout(timer);
        timer = null;

        initialize().catch(error => {
            cleanup();

            if (wrapper.isConnected) {
                wrapper.textContent =
                    "Map error: " + error.message;
            }
        });
    }

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

    frame = requestAnimationFrame(start);

    timer = setTimeout(() => {
        if (!started) cleanup();
    }, 60000);

    return wrapper;
}

export function renderPydeckChart(element) {
    const spec = element.data ?? {};

    const layers = spec.layers ?? [];

    const points = [];

    for (const layer of layers) {
        if (
            !["ScatterplotLayer", "PointCloudLayer"]
                .includes(layer.type)
        ) {
            continue;
        }

        const accessor =
            layer.get_position ??
            layer.getPosition ??
            "position";

        for (const row of layer.data ?? []) {
            const position = row[accessor];

            if (Array.isArray(position)) {
                points.push({
                    lat: position[1],
                    lon: position[0],
                    name: row.name ?? ""
                });
            } else {
                points.push(row);
            }
        }
    }

    return renderMap({
        ...element,
        data: layers.length ? points : spec.data ?? [],
        zoom: element.zoom ??
            spec.initialViewState?.zoom ??
            spec.initial_view_state?.zoom
    });
}

import { loadLibrary } from "../core/library_loader.js";
import { normalizeData } from "../core/data_grid.js";

function createChart(element) {
    const wrapper = document.createElement("div");

    wrapper.style.width = typeof element.width === "number"
        ? `${element.width}px`
        : "100%";

    wrapper.style.maxWidth = "100%";

    wrapper.style.minHeight =
        `${Number(element.height) || 350}px`;

    return wrapper;
}

function mountChart(wrapper, initialize) {
    let disposed = false;
    let dispose = null;
    let started = false;
    let frame = null;
    let timer = null;

    function stopWaiting() {
        if (frame !== null) {
            cancelAnimationFrame(frame);
            frame = null;
        }

        if (timer !== null) {
            clearTimeout(timer);
            timer = null;
        }
    }

    function cleanup() {
        if (disposed) return;

        disposed = true;
        stopWaiting();
        observer.disconnect();

        const release = dispose;
        dispose = null;

        release?.();
    }

    const observer = new MutationObserver(() => {
        if (!started) {
            if (wrapper.isConnected) start();
            return;
        }

        if (!wrapper.isConnected) cleanup();
    });

    async function start() {
        if (
            started ||
            disposed ||
            !wrapper.isConnected
        ) return;

        started = true;
        stopWaiting();

        try {
            const release = await initialize();

            if (disposed || !wrapper.isConnected) {
                cleanup();
                release?.();
            } else {
                dispose = release;
            }

        } catch (error) {
            if (wrapper.isConnected) {
                wrapper.textContent =
                    "Chart error: " + error.message;
            }

            cleanup();
        }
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


function isDark() {
    const background = getComputedStyle(document.body)
        .backgroundColor;

    const values = background.match(/[\d.]+/g);

    if (!values || values.length < 3) return false;

    const [r, g, b] = values.map(Number);

    return (r * 299 + g * 587 + b * 114) / 1000 < 128;
}

function plot(element, traces, customLayout = {}, customConfig = {}) {
    const wrapper = createChart(element);

    return mountChart(wrapper, async () => {
        await loadLibrary("plotly");

        if (!wrapper.isConnected) return;

        const dark = isDark();

        const layout = {
            autosize: true,
            height: Number(element.height) || 350,
            paper_bgcolor: "transparent",
            plot_bgcolor: "transparent",
            font: {
                color: dark ? "#eeeeee" : "#31333f"
            },
            margin: {
                l: 55,
                r: 25,
                t: 40,
                b: 50
            },
            legend: {
                orientation: "h"
            },
            hovermode: "closest",
            ...customLayout
        };

        const config = {
            responsive: true,
            displaylogo: false,
            scrollZoom: true,
            ...customConfig
        };

        await Plotly.newPlot(
            wrapper,
            traces,
            layout,
            config
        );

        const resize = new ResizeObserver(() => {
            if (wrapper.isConnected) {
                Plotly.Plots.resize(wrapper);
            }
        });

        resize.observe(wrapper);

        return () => {
            resize.disconnect();
            Plotly.purge(wrapper);
        };
    });
}

function buildTraces(element) {
    const model = normalizeData(element.data);

    const rows = model.rows;
    const columns = model.columns;

    const xColumn = element.x ?? null;

    let yColumns = element.y;

    if (typeof yColumns === "string") {
        yColumns = [yColumns];
    }

    if (!Array.isArray(yColumns)) {
        yColumns = columns.filter(column =>
            column !== xColumn &&
            rows.some(row =>
                typeof row[column] === "number"
            )
        );
    }

    if (!yColumns.length) {
        throw new Error("No numeric chart columns found");
    }

    const palette = [
        "#ff4b4b",
        "#0068c9",
        "#09ab3b",
        "#ff8700",
        "#803df5",
        "#00b4d8"
    ];

    const colorColumn =
        typeof element.color === "string" &&
        columns.includes(element.color)
            ? element.color
            : null;

    const rowIndices = new Map();
    const groupedRows = new Map();

    rows.forEach((row, index) => {
        rowIndices.set(row, index);

        const group = colorColumn
            ? row[colorColumn]
            : null;

        if (!groupedRows.has(group)) {
            groupedRows.set(group, []);
        }

        groupedRows.get(group).push(row);
    });

    const groups = colorColumn
        ? [...groupedRows.keys()]
        : [null];

    const traces = [];

    for (const column of yColumns) {
        for (const group of groups) {
            const selected =
                groupedRows.get(group) ?? [];

            const x = selected.map(row =>
                xColumn == null
                    ? rowIndices.get(row)
                    : row[xColumn]
            );

            const y = selected.map(row => {
                const value = row[column];

                return typeof value === "number" &&
                    Number.isFinite(value)
                        ? value
                        : null;
            });

            const color = Array.isArray(element.color) &&
                element.color.length > 0
                ? element.color[
                    traces.length % element.color.length
                ]
                : typeof element.color === "string" &&
                  !colorColumn
                    ? element.color
                    : palette[
                        traces.length % palette.length
                    ];

            const trace = {
                x,
                y,
                name: colorColumn
                    ? `${column}: ${group}`
                    : column,
                marker: { color },
                line: { color }
            };

            if (element.type === "bar_chart") {
                trace.type = "bar";

                if (element.horizontal) {
                    trace.x = y;
                    trace.y = x;
                    trace.orientation = "h";
                }
            } else {
                trace.type = "scatter";

                trace.mode =
                    element.type === "scatter_chart"
                        ? "markers"
                        : "lines";

                if (element.type === "area_chart") {
                    trace.fill = "tozeroy";

                    if (element.stack === true) {
                        trace.stackgroup = "series";
                    }
                }

                if (element.type === "scatter_chart") {
                    if (typeof element.size === "number") {
                        trace.marker.size = element.size;
                    } else if (
                        typeof element.size === "string" &&
                        columns.includes(element.size)
                    ) {
                        trace.marker.size = selected.map(row =>
                            Math.max(
                                1,
                                Number(row[element.size]) || 1
                            )
                        );
                    }
                }
            }

            traces.push(trace);
        }
    }

    return traces;
}

function renderStandardChart(element) {
    try {
        const traces = buildTraces(element);

        const horizontal =
            element.type === "bar_chart" &&
            element.horizontal;

        const xTitle = element.x_label ??
            element.x ?? "";

        const yTitle = element.y_label ??
            (typeof element.y === "string"
                ? element.y
                : "");

        return plot(element, traces, {
            xaxis: {
                title: horizontal ? yTitle : xTitle
            },
            yaxis: {
                title: horizontal ? xTitle : yTitle
            },
            barmode: element.stack === true
                ? "stack"
                : "group",
            showlegend: traces.length > 1
        });
    } catch (error) {
        const wrapper = createChart(element);
        wrapper.textContent = error.message;
        return wrapper;
    }
}

export function renderLineChart(element) {
    return renderStandardChart(element);
}

export function renderBarChart(element) {
    return renderStandardChart(element);
}

export function renderAreaChart(element) {
    return renderStandardChart(element);
}

export function renderScatterChart(element) {
    return renderStandardChart(element);
}

export function renderPlotlyChart(element) {
    const figure = element.data ?? {};

    let traces;

    if (Array.isArray(figure.data)) {
        traces = figure.data;
    } else if (
        Array.isArray(figure) &&
        typeof figure[0] === "object"
    ) {
        traces = figure;
    } else if (Array.isArray(figure)) {
        traces = [{
            y: figure,
            type: "scatter",
            mode: "lines"
        }];
    } else {
        traces = [figure];
    }

    return plot(
        element,
        traces,
        figure.layout ?? {},
        element.config ?? figure.config ?? {}
    );
}

export function renderVegaLiteChart(element) {
    const wrapper = createChart(element);

    return mountChart(wrapper, async () => {
        await loadLibrary("vega");

        if (!wrapper.isConnected) return;

        const spec = structuredClone(
            element.spec ?? element.data ?? {}
        );

        if (element.spec && element.data) {
            spec.data = {
                values: normalizeData(element.data).rows
            };
        }

        spec.$schema ??=
            "https://vega.github.io/schema/vega-lite/v5.json";

        spec.width ??= "container";
        spec.height ??= Number(element.height) || 300;

        const result = await vegaEmbed(wrapper, spec, {
            actions: true,
            renderer: "canvas",
            theme: isDark() ? "dark" : undefined
        });

        return () => result.view.finalize();
    });
}

export function renderAltairChart(element) {
    return renderVegaLiteChart(element);
}

let vizPromise = null;

export function renderGraphvizChart(element) {
    const wrapper = createChart(element);

    return mountChart(wrapper, async () => {
        await loadLibrary("graphviz");

        if (!wrapper.isConnected) return;

        vizPromise ??= Viz.instance().catch(error => {
            vizPromise = null;
            throw error;
        });

        const viz = await vizPromise;

        if (!wrapper.isConnected) return;

        const svg = viz.renderSVGElement(
            String(element.data ?? "")
        );

        if (!wrapper.isConnected) return;

        svg.style.maxWidth = "100%";
        svg.style.height = "auto";

        wrapper.appendChild(svg);
    });
}

export function normalizeData(data) {
    if (Array.isArray(data)) {
        if (!data.length) {
            return { columns: [], rows: [], kind: "records" };
        }

        if (Array.isArray(data[0])) {
            const columns = Array.from(
                { length: data.reduce((max, row) => Math.max(max, row.length), 0) },
                (_, i) => String(i)
            );

            return {
                columns,
                kind: "matrix",
                rows: data.map(row =>
                    Object.fromEntries(
                        columns.map((c, i) => [c, row[i] ?? null])
                    )
                )
            };
        }

        if (data[0] !== null && typeof data[0] === "object") {
            const columnSet = new Set();

            for (const row of data) {
                for (const key of Object.keys(row)) {
                    columnSet.add(key);
                }
            }

            return {
                columns: [...columnSet],
                kind: "records",
                rows: data.map(row => ({ ...row }))
            };
        }

        return {
            columns: ["0"],
            kind: "list",
            rows: data.map(value => ({ "0": value }))
        };
    }

    if (data && typeof data === "object") {
        const columns = Object.keys(data).filter(
            key => typeof data[key] !== "function"
        );

        const length = columns.reduce(
            (max, c) => Math.max(
                max,
                Array.isArray(data[c]) ? data[c].length : 1
            ),
            0
        );

        return {
            columns,
            kind: "dictionary",
            rows: Array.from({ length }, (_, i) =>
                Object.fromEntries(
                    columns.map(c => [
                        c,
                        Array.isArray(data[c])
                            ? data[c][i] ?? null
                            : data[c]
                    ])
                )
            )
        };
    }

    return { columns: [], rows: [], kind: "records" };
}

export function restoreData(rows, model) {
    if (model.kind === "matrix") {
        return rows.map(row =>
            model.columns.map(c => row[c])
        );
    }

    if (model.kind === "list") {
        return rows.map(row => row["0"]);
    }

    if (model.kind === "dictionary") {
        return Object.fromEntries(
            model.columns.map(c => [
                c,
                rows.map(row => row[c])
            ])
        );
    }

    return rows.map(row => ({ ...row }));
}

export function getColumnConfig(element, column) {
    const config = element.column_config?.[column];

    if (typeof config === "string") {
        return { label: config };
    }

    return config ?? {};
}

export function visibleColumns(element, columns) {
    const order = element.column_order ?? columns;
    const available = new Set(columns);

    return order.filter(column =>
        available.has(column) &&
        element.column_config?.[column] !== null
    );
}

export function applyGridSize(wrapper, element) {
    wrapper.style.overflow = "auto";
    wrapper.style.maxWidth = "100%";

    if (typeof element.height === "number") {
        wrapper.style.height = `${element.height}px`;
    }

    if (typeof element.width === "number") {
        wrapper.style.width = `${element.width}px`;
    } else if (element.width === "content") {
        wrapper.style.width = "fit-content";
    } else {
        wrapper.style.width = "100%";
    }
}

export function formatCell(value, config = {}) {
    if (value == null) return "";

    if (typeof value === "number" &&
        typeof config.format === "string") {

        const match = config.format.match(/%(\.\d+)?[fd]/);

        if (match) {
            const precision = match[1]
                ? Number(match[1].slice(1))
                : 0;

            return config.format.replace(
                match[0],
                value.toFixed(precision)
            );
        }
    }

    return typeof value === "object"
        ? JSON.stringify(value)
        : String(value);
}

export function createColumnHeader(column, config) {
    const th = document.createElement("th");

    th.textContent = config.label ?? column;

    if (config.help) th.title = config.help;

    const widths = {
        small: 75,
        medium: 200,
        large: 400
    };

    const width = widths[config.width] ?? config.width;

    if (typeof width === "number") {
        th.style.minWidth = `${width}px`;
    }

    return th;
}

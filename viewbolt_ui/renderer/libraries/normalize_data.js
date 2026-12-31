function normalizeHybridObject(value) {
    const handle = globalThis.viewbolt_encode(value);

    const response = globalThis.viewbolt_request({
        operation: "protocol",
        action: "str",
        object_id: handle.__viewbolt_object__
    });

    return response.result;
}

export function normalizeLibraryData(value) {
    if (!value || typeof value !== "object") {
        return value;
    }

    if (globalThis.viewbolt_is_remote?.(value)) {
        return value;
    }

    if (value._pandas_dataframe === true) {
        return value.to_dict("records");
    }

    if (
        value._pandas_series === true ||
        value._numpy_array === true
    ) {
        return value.tolist();
    }

    return value;
}

export function normalizeLibraryArguments(method, args) {
    const supported = new Set([
        "write",
        "dataframe",
        "table",
        "data_editor",
        "line_chart",
        "bar_chart",
        "area_chart",
        "scatter_chart",
        "json"
    ]);

    if (!supported.has(method)) return args;

    return args.map(value => {
        if (globalThis.viewbolt_is_remote?.(value)) {
            return method === "write"
                ? normalizeHybridObject(value)
                : value;
        }

        if (value && typeof value === "object" &&
            !Array.isArray(value) &&
            Object.hasOwn(value, "data") &&
            !value._pandas_dataframe &&
            !value._pandas_series &&
            !value._numpy_array) {

            return {
                ...value,
                data: normalizeLibraryData(value.data)
            };
        }

        return normalizeLibraryData(value);
    });
}

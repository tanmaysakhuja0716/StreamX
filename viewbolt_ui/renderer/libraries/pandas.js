function plain(value) {
    if (value?.tolist) return value.tolist();
    return value;
}

function missing(value) {
    return value === null ||
        value === undefined ||
        Number.isNaN(value);
}

function series(data, name = null) {
    const values = Array.from(plain(data));

    function numeric() {
        return values.filter(
            x => typeof x === "number" && !missing(x)
        );
    }

    return {
        _pandas_series: true,
        name,
        size: values.length,
        values,

        tolist: () => [...values],

        __len__: () => values.length,

        __getitem__(i) {
            return values[i < 0 ? values.length + i : i];
        },

        *[Symbol.iterator]() {
            yield* values;
        },

        sum() {
            return numeric().reduce((a,b) => a+b, 0);
        },

        mean() {
            return this.sum() / numeric().length;
        },

        min() {
            return Math.min(...numeric());
        },

        max() {
            return Math.max(...numeric());
        },

        count() {
            return values.filter(x => !missing(x)).length;
        },

        unique() {
            return [...new Set(values)];
        },

        isna() {
            return series(values.map(missing), name);
        },

        fillna(value) {
            return series(values.map(
                x => missing(x) ? value : x
            ), name);
        },

        __gt__(other) {
            return series(values.map(x => x > other));
        },

        __lt__(other) {
            return series(values.map(x => x < other));
        },

        __ge__(other) {
            return series(values.map(x => x >= other));
        },

        __le__(other) {
            return series(values.map(x => x <= other));
        },

        __eq__(other) {
            return series(values.map(x => x === other));
        },

        __add__(other) {
            return series(values.map((x,i) =>
                x + (other?._pandas_series
                    ? other.values[i] : other)
            ), name);
        },

        __mul__(other) {
            return series(values.map((x,i) =>
                x * (other?._pandas_series
                    ? other.values[i] : other)
            ), name);
        },

        __str__() {
            return JSON.stringify(values);
        },

        toString() {
            return this.__str__();
        }
    };
}

function dataframe(data = [], suppliedColumns = null) {
    let rows;
    let columns;

    if (suppliedColumns &&
        !Array.isArray(suppliedColumns)) {
        suppliedColumns = suppliedColumns.columns ?? null;
    }

    if (Array.isArray(data)) {
        if (data.length && Array.isArray(data[0])) {
            columns = suppliedColumns ??
                data[0].map((_,i) => String(i));

            rows = data.map(row =>
                Object.fromEntries(columns.map(
                    (name,i) => [name, row[i] ?? null]
                ))
            );
        } else {
            columns = suppliedColumns ??
                [...new Set(data.flatMap(
                    row => Object.keys(row)
                        .filter(k => !k.startsWith("__"))
                ))];

            rows = data.map(row =>
                Object.fromEntries(columns.map(
                    name => [name, row[name] ?? null]
                ))
            );
        }
    } else {
        columns = suppliedColumns ??
            Object.keys(data).filter(
                key => !key.startsWith("__") &&
                    typeof data[key] !== "function"
            );

        const arrays = columns.map(
            name => plain(data[name])
        );

        if (!arrays.every(Array.isArray)) {
            throw new Error("Expected column arrays");
        }

        const length = arrays[0]?.length ?? 0;

        if (!arrays.every(a => a.length === length)) {
            throw new Error("Column lengths must match");
        }

        rows = Array.from(
            { length: length },
            (_,i) => Object.fromEntries(
                columns.map((name,j) =>
                    [name, arrays[j][i]]
                )
            )
        );
    }

    const result = {
        _pandas_dataframe: true,

        get columns() {
            return [...columns];
        },

        get shape() {
            return [rows.length, columns.length];
        },

        get empty() {
            return !rows.length || !columns.length;
        },

        get values() {
            return rows.map(row =>
                columns.map(name => row[name])
            );
        },

        __len__() {
            return rows.length;
        },

        __getitem__(key) {
            if (key?._pandas_series) {
                if (key.values.length !== rows.length) {
                    throw new Error("Invalid filter length");
                }

                return dataframe(
                    rows.filter((_,i) => key.values[i]),
                    columns
                );
            }

            if (Array.isArray(key)) {
                return dataframe(rows, key);
            }

            if (!columns.includes(key)) {
                throw new Error(`Unknown column: ${key}`);
            }

            return series(
                rows.map(row => row[key]), key
            );
        },

        __setitem__(key, value) {
            value = plain(value);

            if (Array.isArray(value) &&
                value.length !== rows.length) {
                throw new Error("Invalid column length");
            }

            if (!columns.includes(key)) columns.push(key);

            rows.forEach((row,i) => {
                row[key] = Array.isArray(value)
                    ? value[i]
                    : value;
            });
        },

        head(n = 5) {
            return dataframe(rows.slice(0,n), columns);
        },

        tail(n = 5) {
            return dataframe(
                n === 0 ? [] : rows.slice(-n),
                columns
            );
        },

        to_dict(orient = "dict") {
            if (typeof orient === "object") {
                orient = orient.orient ?? "dict";
            }

            if (orient === "records") {
                return rows.map(row => ({...row}));
            }

            if (orient === "list") {
                return Object.fromEntries(columns.map(
                    name => [
                        name,
                        rows.map(row => row[name])
                    ]
                ));
            }

            if (orient !== "dict") {
                throw new Error("Unsupported orientation");
            }

            return Object.fromEntries(columns.map(
                name => [
                    name,
                    Object.fromEntries(rows.map(
                        (row,i) => [i,row[name]]
                    ))
                ]
            ));
        },

        sort_values(by, ascending = true) {
            if (typeof by === "object") {
                ascending = by.ascending ?? true;
                by = by.by;
            }

            if (typeof ascending === "object") {
                ascending = ascending.ascending ?? true;
            }

            if (!columns.includes(by)) {
                throw new Error(`Unknown column: ${by}`);
            }

            const sorted = [...rows].sort((a,b) => {
                if (missing(a[by])) {
                    return missing(b[by]) ? 0 : 1;
                }

                if (missing(b[by])) return -1;

                const order = a[by] > b[by] ? 1 :
                    a[by] < b[by] ? -1 : 0;

                return ascending ? order : -order;
            });

            return dataframe(sorted, columns);
        },

        dropna() {
            return dataframe(rows.filter(row =>
                columns.every(name => !missing(row[name]))
            ), columns);
        },

        fillna(value) {
            return dataframe(rows.map(row =>
                Object.fromEntries(columns.map(name => [
                    name,
                    missing(row[name]) ? value : row[name]
                ]))
            ), columns);
        },

        describe() {
            const numeric = columns.filter(name =>
                rows.some(row =>
                    typeof row[name] === "number"
                )
            );

            return dataframe(numeric.map(name => {
                const s = this.__getitem__(name);

                return {
                    column: name,
                    count: s.count(),
                    mean: s.mean(),
                    min: s.min(),
                    max: s.max()
                };
            }));
        },

        to_csv() {
            function escape(value) {
                if (missing(value)) return "";

                const text = String(value);

                return /[",\n\r]/.test(text)
                    ? '"' + text.replace(/"/g,'""') + '"'
                    : text;
            }

            return [
                columns.map(escape).join(","),
                ...rows.map(row =>
                    columns.map(name =>
                        escape(row[name])
                    ).join(",")
                )
            ].join("\n") + "\n";
        },

        __str__() {
            return JSON.stringify(rows);
        },

        toString() {
            return this.__str__();
        }
    };

    return extendFrame(result);
}

export const pandasBridge = {
    DataFrame: dataframe,
    Series: series,

    concat(frames) {
        return dataframe(frames.flatMap(
            frame => frame.to_dict("records")
        ));
    },

    isna(value) {
        return missing(value);
    },

    notna(value) {
        return !missing(value);
    }
};

function parseCSV(text, separator = ",") {
    if (typeof separator !== "string" ||
        separator.length !== 1) {
        throw new Error("Expected single-character separator");
    }

    text = String(text).replace(/^\uFEFF/, "");

    const records = [];

    let row = [];
    let field = "";
    let quoted = false;

    for (let i = 0; i < text.length; i++) {
        const char = text[i];

        if (quoted) {
            if (char === '"') {
                if (text[i + 1] === '"') {
                    field += '"';
                    i++;
                } else {
                    quoted = false;
                }
            } else {
                field += char;
            }

            continue;
        }

        if (char === '"' && field === "") {
            quoted = true;
        } else if (char === separator) {
            row.push(field);
            field = "";
        } else if (char === "\n" || char === "\r") {
            if (char === "\r" && text[i + 1] === "\n") {
                i++;
            }

            row.push(field);

            if (row.some(value => value !== "")) {
                records.push(row);
            }

            row = [];
            field = "";
        } else {
            field += char;
        }
    }

    if (quoted) {
        throw new Error("Unclosed CSV quoted field");
    }

    if (field !== "" || row.length) {
        row.push(field);
        records.push(row);
    }

    if (!records.length) return dataframe([]);

    const headers = records.shift();

    const rows = records.map(row => {
        if (row.length !== headers.length) {
            throw new Error("Invalid CSV row length");
        }

        return row.map(value => {
            if (value.trim() === "") return null;

            if (/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(
                value.trim()
            )) {
                return Number(value);
            }

            return value;
        });
    });

    return dataframe(rows, headers);
}

function groupby(frame, by) {
    const keys = Array.isArray(by) ? by : [by];
    const groups = new Map();

    for (const key of keys) {
        if (!frame.columns.includes(key)) {
            throw new Error(`Unknown column: ${key}`);
        }
    }

    for (const row of frame.to_dict("records")) {
        if (keys.some(key => missing(row[key]))) continue;

        const id = JSON.stringify(
            keys.map(key => row[key])
        );

        if (!groups.has(id)) groups.set(id, []);

        groups.get(id).push(row);
    }

    function aggregate(operation, selected = null) {
        const result = [];

        for (const rows of groups.values()) {
            const output = Object.fromEntries(
                keys.map(key => [key, rows[0][key]])
            );

            const columns = selected
                ? [selected]
                : frame.columns.filter(
                    name => !keys.includes(name)
                );

            for (const column of columns) {
                const values = rows.map(row => row[column]);

                const numeric = values.filter(
                    x => typeof x === "number" &&
                        !missing(x)
                );

                if (operation === "count") {
                    output[column] = values.filter(
                        x => !missing(x)
                    ).length;

                    continue;
                }

                if (!numeric.length) continue;

                const sum = numeric.reduce(
                    (a,b) => a+b, 0
                );

                output[column] = {
                    sum: () => sum,
                    mean: () => sum / numeric.length,
                    min: () => Math.min(...numeric),
                    max: () => Math.max(...numeric)
                }[operation]();
            }

            result.push(output);
        }

        return dataframe(result);
    }

    function methods(selected = null) {
        return {
            sum: () => aggregate("sum", selected),
            mean: () => aggregate("mean", selected),
            min: () => aggregate("min", selected),
            max: () => aggregate("max", selected),
            count: () => aggregate("count", selected)
        };
    }

    return {
        ...methods(),

        __getitem__(column) {
            if (!frame.columns.includes(column)) {
                throw new Error(`Unknown column: ${column}`);
            }

            return methods(column);
        },

        size() {
            return dataframe(
                [...groups.values()].map(rows => ({
                    ...Object.fromEntries(
                        keys.map(key => [key, rows[0][key]])
                    ),
                    size: rows.length
                }))
            );
        }
    };
}

function mergeFrames(left, right, on, how = "inner") {
    if (on && typeof on === "object" &&
        !Array.isArray(on)) {
        how = on.how ?? "inner";
        on = on.on;
    }

    if (typeof how === "object") {
        how = how.how ?? "inner";
    }

    const keys = Array.isArray(on) ? on : [on];

    if (!["inner", "left", "right", "outer"].includes(how)) {
        throw new Error("Unsupported merge type");
    }

    for (const key of keys) {
        if (!left.columns.includes(key) ||
            !right.columns.includes(key)) {
            throw new Error(`Invalid merge key: ${key}`);
        }
    }

    const a = left.to_dict("records");
    const b = right.to_dict("records");

    const shared = left.columns.filter(
        key => right.columns.includes(key) &&
            !keys.includes(key)
    );

    const index = new Map();
    const matched = new Set();

    function keyOf(row) {
        return JSON.stringify(
            keys.map(key => row[key])
        );
    }

    b.forEach((row,i) => {
        const key = keyOf(row);

        if (!index.has(key)) index.set(key, []);

        index.get(key).push(i);
    });

    function combine(x, y) {
        const result = {};

        for (const key of left.columns) {
            const name = shared.includes(key)
                ? key + "_x" : key;

            result[name] = x?.[key] ?? null;
        }

        for (const key of right.columns) {
            const name = shared.includes(key)
                ? key + "_y" : key;

            if (keys.includes(key) && x) continue;

            result[name] = y?.[key] ?? null;
        }

        return result;
    }

    const rows = [];

    for (const row of a) {
        const matches = index.get(keyOf(row)) ?? [];

        if (matches.length) {
            for (const i of matches) {
                rows.push(combine(row, b[i]));
                matched.add(i);
            }
        } else if (how === "left" || how === "outer") {
            rows.push(combine(row, null));
        }
    }

    if (how === "right" || how === "outer") {
        b.forEach((row,i) => {
            if (!matched.has(i)) {
                rows.push(combine(null, row));
            }
        });
    }

    return dataframe(rows);
}

function extendFrame(frame) {
    frame.groupby = by => groupby(frame, by);

    frame.merge = (other, on, how = "inner") =>
        mergeFrames(frame, other, on, how);

    frame.copy = () => dataframe(
        frame.to_dict("records"), frame.columns
    );

    frame.rename = (options = {}) => {
        const mapping = options.columns ?? {};

        const columns = frame.columns.map(
            name => mapping[name] ?? name
        );

        return dataframe(frame.values, columns);
    };

    frame.drop_duplicates = () => {
        const seen = new Set();

        return dataframe(
            frame.to_dict("records").filter(row => {
                const key = JSON.stringify(
                    frame.columns.map(name => row[name])
                );

                if (seen.has(key)) return false;

                seen.add(key);
                return true;
            }),
            frame.columns
        );
    };

    frame.iloc = {
        __getitem__(index) {
            const rows = frame.to_dict("records");

            if (Array.isArray(index)) {
                const [r,c] = index;

                const row = rows[
                    r < 0 ? rows.length + r : r
                ];

                const column = frame.columns[
                    c < 0 ? frame.columns.length + c : c
                ];

                if (!row || column === undefined) {
                    throw new Error("iloc index out of range");
                }

                return row[column];
            }

            const row = rows[
                index < 0 ? rows.length + index : index
            ];

            if (!row) {
                throw new Error("iloc index out of range");
            }

            return series(
                frame.columns.map(name => row[name])
            );
        }
    };

    return frame;
}

Object.assign(pandasBridge, {
    merge: mergeFrames,

    read_csv(source, options = {}) {
        if (typeof source !== "string") {
            throw new Error(
                "Expected CSV text. Decode uploaded file first."
            );
        }

        if (!source.includes("\n") &&
            !source.includes("\r")) {
            throw new Error(
                "Pass CSV content, not a filesystem path"
            );
        }

        return parseCSV(source, options.sep ?? ",");
    }
});

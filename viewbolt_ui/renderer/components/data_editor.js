import { renderAdvancedCell, isReadOnlyColumn } from "../core/advanced_cells.js";
import {
    normalizeData,
    restoreData,
    visibleColumns,
    getColumnConfig,
    applyGridSize,
    createColumnHeader
} from "../core/data_grid.js";

export function renderDataEditor(element, state) {
    const wrapper = document.createElement("div");
    wrapper.className = "viewbolt-data-editor";

    const key = element.id;
    const model = normalizeData(element.data);

    const sourceKey = `__editor_source__:${key}`;

    const sourceSnapshot = JSON.stringify({
        kind: model.kind,
        columns: model.columns,
        rows: model.rows
    });

    const sourceChanged =
        state[sourceKey] !== sourceSnapshot;

    const rows = sourceChanged
        ? model.rows.map(row => ({ ...row }))
        : normalizeData(
            state[key] ?? element.data
        ).rows;

    state[sourceKey] = sourceSnapshot;

    const columns = visibleColumns(
        element,
        model.columns
    );

    const disabled = element.disabled === true;
    const mode = element.num_rows ?? "fixed";

    const canAdd = !disabled &&
        ["dynamic", "add"].includes(mode);

    const canDelete = !disabled &&
        ["dynamic", "delete"].includes(mode);

    const showIndex = element.hide_index !== true;

    const table = document.createElement("table");
    const thead = document.createElement("thead");
    const tbody = document.createElement("tbody");
    const headerRow = document.createElement("tr");

    table.className = "viewbolt-data-editor-table";

    function save(notify = false) {
        state[key] = restoreData(rows, model);

        if (notify) {
            wrapper.dispatchEvent(
                new Event("change", { bubbles: true })
            );
        }
    }

    const columnConfigs = new Map(
        columns.map(column => [
            column,
            getColumnConfig(element, column)
        ])
    );

    const columnTypes = new Map();

    function columnType(column) {
        if (columnTypes.has(column)) {
            return columnTypes.get(column);
        }

        const config = columnConfigs.get(column);

        const type = inferColumnType(column, config);

        columnTypes.set(column, type);

        return type;
    }

    function inferColumnType(column, config) {

        if (config.column_type) {
            return config.column_type;
        }

        const value = model.rows.find(
            row => row[column] != null
        )?.[column];

        if (typeof value === "number") return "number";
        if (typeof value === "boolean") return "checkbox";

        return "text";
    }

    if (showIndex) {
        headerRow.appendChild(document.createElement("th"));
    }

    columns.forEach(column => {
        headerRow.appendChild(
            createColumnHeader(
                column,
                getColumnConfig(element, column)
            )
        );
    });

    if (canDelete) {
        const th = document.createElement("th");
        th.textContent = "Delete";
        headerRow.appendChild(th);
    }

    function renderRows() {
        const batch = document.createDocumentFragment();

        rows.forEach((row, index) => {
            const tr = document.createElement("tr");

            if (showIndex) {
                const td = document.createElement("td");
                td.textContent = index;
                tr.appendChild(td);
            }

            columns.forEach(column => {
                const td = document.createElement("td");

                const config = columnConfigs.get(column);

                const type = columnType(column);

                if (isReadOnlyColumn(type)) {
                    renderAdvancedCell(td, row[column], config);
                    tr.appendChild(td);
                    return;
                }



                const input = document.createElement(
                    type === "selectbox" ? "select" : "input"
                );

                if (type === "selectbox") {
                    const options = config.options ?? [];

                    const empty = document.createElement("option");
                    empty.value = "";
                    empty.textContent = "";
                    input.appendChild(empty);

                    options.forEach((value, i) => {
                        const option = document.createElement("option");

                        option.value = String(i);
                        option.textContent = String(value);

                        input.appendChild(option);
                    });

                    const selected = options.indexOf(row[column]);

                    input.value = selected < 0
                        ? ""
                        : String(selected);

                } else {
                    input.type = type === "link"
                        ? "url"
                        : type === "list"
                        ? "text"
                        : type;

                    if (type === "checkbox") {
                        input.checked = Boolean(row[column]);
                    } else {
                        input.value = type === "list" &&
                            Array.isArray(row[column])
                            ? JSON.stringify(row[column])
                            : row[column] ?? "";
                    }
                }

                if (type === "number") {
                    input.step = config.step ?? "any";

                    if (config.min_value != null) {
                        input.min = config.min_value;
                    }

                    if (config.max_value != null) {
                        input.max = config.max_value;
                    }
                }

                if (config.max_chars != null &&
                    type === "text") {
                    input.maxLength = config.max_chars;
                }

                input.required = config.required === true;

                if (config.validate && type === "text") {
                    input.pattern = config.validate;
                }

                if (["date", "time", "datetime-local"].includes(type)) {
                    if (config.min_value != null) {
                        input.min = config.min_value;
                    }

                    if (config.max_value != null) {
                        input.max = config.max_value;
                    }

                    if (config.step != null) {
                        input.step = config.step;
                    }
                }

                input.disabled = disabled ||
                    config.disabled === true ||
                    (
                        Array.isArray(element.disabled) &&
                        element.disabled.includes(column)
                    );

                input.addEventListener("input", () => {
                    input.setCustomValidity("");
                });

                input.addEventListener("change", event => {
                    if (!input.checkValidity()) {
                        event.stopPropagation();
                        input.reportValidity();
                        return;
                    }

                    if (type === "number") {
                        row[column] = input.value === ""
                            ? null
                            : Number(input.value);

                    } else if (type === "checkbox") {
                        row[column] = input.checked;

                    } else if (type === "selectbox") {
                        row[column] = input.value === ""
                            ? null
                            : config.options[Number(input.value)];

                    } else if (type === "list") {
                        try {
                            const value = JSON.parse(input.value);

                            if (!Array.isArray(value)) {
                                throw new Error("Expected a list");
                            }

                            row[column] = value;
                            input.setCustomValidity("");
                        } catch {
                            event.stopPropagation();
                            input.setCustomValidity("Enter a valid JSON list");
                            input.reportValidity();
                            return;
                        }
                    } else {
                        row[column] = input.value;
                    }

                    save();
                });

                td.appendChild(input);
                tr.appendChild(td);
            });

            if (canDelete) {
                const td = document.createElement("td");
                const button = document.createElement("button");

                button.type = "button";
                button.textContent = "Delete";

                button.addEventListener("click", () => {
                    rows.splice(index, 1);
                    renderRows();
                    save(true);
                });

                td.appendChild(button);
                tr.appendChild(td);
            }

            batch.appendChild(tr);
        });

        tbody.replaceChildren(batch);
    }

    thead.appendChild(headerRow);
    table.append(thead, tbody);
    wrapper.appendChild(table);

    if (canAdd) {
        const button = document.createElement("button");

        button.type = "button";
        button.textContent = "+ Add row";
        button.className = "viewbolt-data-editor-add";

        button.addEventListener("click", () => {
            rows.push(
                Object.fromEntries(
                    model.columns.map(column => [
                        column,
                        getColumnConfig(element, column).default
                            ?? null
                    ])
                )
            );

            renderRows();
            save(true);
        });

        wrapper.appendChild(button);
    }

    applyGridSize(wrapper, element);
    renderRows();
    save();

    return wrapper;
}

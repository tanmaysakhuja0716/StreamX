import { createVirtualGrid } from "../core/virtual_grid.js";
import { renderAdvancedCell } from "../core/advanced_cells.js";
import {
    normalizeData,
    visibleColumns,
    getColumnConfig,
    applyGridSize,
    formatCell,
    createColumnHeader
} from "../core/data_grid.js";

export function renderDataframe(element) {
    const wrapper = document.createElement("div");
    const table = document.createElement("table");
    const thead = document.createElement("thead");
    const tbody = document.createElement("tbody");
    const headerRow = document.createElement("tr");

    const interactive = element.type !== "table";

    wrapper.className = interactive
        ? "viewbolt-dataframe"
        : "viewbolt-table-wrapper";

    table.className = interactive
        ? "viewbolt-dataframe-table"
        : "viewbolt-table";

    const model = normalizeData(element.data);
    const columns = visibleColumns(element, model.columns);

    const rows = model.rows.map((row, index) => ({
        row,
        index
    }));

    const columnConfigs = new Map(
        columns.map(column => [
            column,
            getColumnConfig(element, column)
        ])
    );

    const showIndex = element.hide_index !== true;

    let sortColumn = null;
    let ascending = true;

    let virtualGrid = null;

    function renderRow({ row, index }) {
            const tr = document.createElement("tr");

            if (showIndex) {
                const td = document.createElement("td");
                td.textContent = index;
                tr.appendChild(td);
            }

            columns.forEach(column => {
                const td = document.createElement("td");

                const config = columnConfigs.get(column);

                if (!renderAdvancedCell(td, row[column], config)) {
                    td.textContent = formatCell(row[column], config);
                }

                if (typeof element.row_height === "number") {
                    td.style.height = `${element.row_height}px`;
                }

                tr.appendChild(td);
            });

        return tr;
    }

    function renderRows() {
        if (virtualGrid) {
            virtualGrid.render();
            return;
        }

        const batch = document.createDocumentFragment();

        rows.forEach(item => {
            batch.appendChild(renderRow(item));
        });

        tbody.replaceChildren(batch);
    }

    if (showIndex) {
        headerRow.appendChild(document.createElement("th"));
    }

    columns.forEach(column => {
        const th = createColumnHeader(
            column,
            getColumnConfig(element, column)
        );

        if (interactive) {
            th.style.cursor = "pointer";

            th.addEventListener("click", () => {
                ascending = sortColumn === column
                    ? !ascending
                    : true;

                sortColumn = column;

                rows.sort((a, b) => {
                    const x = a.row[column];
                    const y = b.row[column];

                    const result =
                        typeof x === "number" &&
                        typeof y === "number"
                            ? x - y
                            : String(x ?? "").localeCompare(
                                String(y ?? "")
                            );

                    return ascending ? result : -result;
                });

                wrapper.scrollTop = 0;
                renderRows();
            });
        }

        headerRow.appendChild(th);
    });

    thead.appendChild(headerRow);
    table.append(thead, tbody);
    wrapper.appendChild(table);

    applyGridSize(wrapper, element);

    const variableHeightTypes = new Set([
        "image", "progress", "json",
        "line_chart", "bar_chart", "area_chart"
    ]);

    const canVirtualize =
        interactive &&
        rows.length > 200 &&
        !columns.some(column =>
            variableHeightTypes.has(
                columnConfigs.get(column)?.column_type
            )
        );

    if (canVirtualize) {
        if (typeof element.height !== "number") {
            wrapper.style.height = "400px";
        }

        table.style.tableLayout = "fixed";

        virtualGrid = createVirtualGrid({
            wrapper,
            tbody,
            columns: columns.length + Number(showIndex),
            rowCount: () => rows.length,
            rowHeight: Number.isFinite(element.row_height)
                ? Math.max(44, element.row_height)
                : 44,
            renderRow: i => renderRow(rows[i])
        });
    }

    renderRows();

    return wrapper;
}

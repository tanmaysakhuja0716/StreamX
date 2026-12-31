import { renderDataframe } from "./dataframe.js";

export function renderTable(element) {
    return renderDataframe({
        ...element,
        type: "table"
    });
}

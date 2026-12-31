import { renderSelection } from "../core/selection.js";

export function renderMultiselect(element, state) {
    return renderSelection(element, state, true);
}
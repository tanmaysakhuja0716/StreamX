import { renderChoiceButtons } from "../core/selection.js";

export function renderPills(element, state) {
    return renderChoiceButtons(element, state, "pills");
}
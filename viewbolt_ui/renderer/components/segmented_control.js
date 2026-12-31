import { renderChoiceButtons } from "../core/selection.js";

export function renderSegmentedControl(element, state) {
    return renderChoiceButtons(element, state, "segmented");
}
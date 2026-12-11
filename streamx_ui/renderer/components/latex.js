export function renderLatex(element) {
    const formula = document.createElement("div");

    formula.className = "streamx-latex";
    formula.textContent = element.label;

    return formula;
}
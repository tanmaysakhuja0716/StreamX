export function renderLatex(element) {
    const formula = document.createElement("div");

    formula.className = "viewbolt-latex";
    formula.textContent = element.label;

    return formula;
}
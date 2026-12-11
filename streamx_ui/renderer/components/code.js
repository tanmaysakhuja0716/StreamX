export function renderCode(element) {
    const pre = document.createElement("pre");
    const code = document.createElement("code");

    code.textContent = element.label;
    pre.appendChild(code);

    return pre;
}
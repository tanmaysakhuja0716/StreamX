export function renderJson(element) {
    const pre = document.createElement("pre");

    pre.className = "viewbolt-json";
    pre.textContent = JSON.stringify(element.value, null, 2);

    return pre;
}
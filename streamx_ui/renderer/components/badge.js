export function renderBadge(element) {
    const badge = document.createElement("span");

    badge.className = "streamx-badge";
    badge.textContent = element.label;

    return badge;
}
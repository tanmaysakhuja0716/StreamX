export function renderBadge(element) {
    const badge = document.createElement("span");

    badge.className = "viewbolt-badge";
    badge.textContent = element.label;

    return badge;
}
export function renderSidebar(element, widgetState, renderChildren) {
    const sidebar = document.createElement("aside");

    sidebar.className = "viewbolt-sidebar";

    renderChildren(element.children || [], sidebar);

    return sidebar;
}
let collapsed = false;
let initialized = false;

export function configureSidebar(value) {
    if (initialized) return;

    if (value === "collapsed") {
        collapsed = true;
        initialized = true;
    } else if (value === "expanded" || value === "auto") {
        collapsed = false;
        initialized = true;
    }
}

const toggle = document.createElement("button");

toggle.id = "streamx-sidebar-toggle";
toggle.type = "button";
toggle.hidden = true;

document.body.appendChild(toggle);

function applySidebarState() {
    document.body.classList.toggle(
        "streamx-sidebar-collapsed",
        collapsed
    );

    toggle.textContent = collapsed ? "»" : "«";

    const label = collapsed
        ? "Expand sidebar"
        : "Collapse sidebar";

    toggle.title = label;
    toggle.setAttribute("aria-label", label);
    toggle.setAttribute(
        "aria-expanded",
        String(!collapsed)
    );
}

toggle.addEventListener("click", () => {
    initialized = true;
    collapsed = !collapsed;

    applySidebarState();
});

export function syncSidebar(root, scrollTop = 0) {
    const sidebar = root.querySelector(
        ":scope > .streamx-sidebar"
    );

    const exists = Boolean(sidebar);

    document.body.classList.toggle(
        "streamx-has-sidebar",
        exists
    );

    toggle.hidden = !exists;

    if (exists) {
        initialized = true;
        applySidebarState();

        if (!collapsed) {
            sidebar.scrollTop = scrollTop;
        }
    } else {
        document.body.classList.remove(
            "streamx-sidebar-collapsed"
        );
    }
}
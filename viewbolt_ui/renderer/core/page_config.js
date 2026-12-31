import { createThemeControl } from "./theme.js";
import { validateURL } from "./security.js";

function setPageIcon(icon) {
    document.querySelectorAll("link[rel*='icon']")
        .forEach(node => node.remove());

    const link = document.createElement("link");

    link.rel = "icon";
    link.type = "image/png";

    const value = String(icon);

    if (/^(https?:\/\/|\/|\.\/)/i.test(value)) {
        link.removeAttribute("type");
        link.href = validateURL(value, "image");
    } else {
        const canvas = document.createElement("canvas");

        canvas.width = 64;
        canvas.height = 64;

        const ctx = canvas.getContext("2d");

        ctx.font = '48px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillText(value, 32, 32);

        link.href = canvas.toDataURL("image/png");
    }

    document.head.appendChild(link);
}

function configureMenu(items = {}) {
    let menu = document.getElementById("viewbolt-page-menu");

    if (!menu) {
        menu = document.createElement("details");
        menu.id = "viewbolt-page-menu";
        document.body.appendChild(menu);
    }

    const wasOpen = menu.open;
    menu.replaceChildren();

    const summary = document.createElement("summary");
    summary.textContent = "⋮";
    summary.title = "Application menu";

    menu.appendChild(summary);

    const panel = document.createElement("div");
    panel.className = "viewbolt-menu-panel";

    const themeLabel = document.createElement("label");
    themeLabel.textContent = "Theme";
    themeLabel.htmlFor = "viewbolt-theme-select";

    const themeControl = createThemeControl();

    themeControl.style.position = "static";
    themeControl.style.inset = "auto";

    panel.appendChild(themeLabel);
    panel.appendChild(themeControl);

    for (const [label, value] of Object.entries(items)) {
        if (value == null || label.startsWith("__")) {
            continue;
        }

        if (typeof value !== "string") continue;

        if (label.toLowerCase() === "about") {
            const button = document.createElement("button");
            button.textContent = "About";

            button.onclick = () => {
                alert(value);
                menu.open = false;
            };

            panel.appendChild(button);
        } else if (/^https?:\/\//i.test(value)) {
            const link = document.createElement("a");

            link.textContent = label;
            link.href = validateURL(value, "link");
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            panel.appendChild(link);
        }
    }

    menu.appendChild(panel);
    menu.hidden = false;
    menu.open = wasOpen;
}

export function configurePage(options = {}) {
    if (options.page_title != null) {
        document.title = options.page_title;
    }

    if (options.page_icon != null) {
        setPageIcon(options.page_icon);
    }

    if (options.menu_items != null) {
        configureMenu(options.menu_items);
    }
}

configureMenu();

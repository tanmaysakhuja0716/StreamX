const STORAGE_KEY = "viewbolt:theme";

const systemTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
);

const validThemes = ["light", "dark", "system"];

function readTheme() {
    try {
        const value = localStorage.getItem(STORAGE_KEY);

        return validThemes.includes(value)
            ? value
            : "system";
    } catch {
        return "system";
    }
}

let preference = readTheme();

function applyTheme() {
    const theme = preference === "system"
        ? (systemTheme.matches ? "dark" : "light")
        : preference;

    document.documentElement.dataset.theme = theme;
}

export function setTheme(theme) {
    if (!validThemes.includes(theme)) {
        return;
    }

    preference = theme;

    try {
        localStorage.setItem(STORAGE_KEY, theme);
    } catch {}

    applyTheme();

    const select = document.getElementById(
        "viewbolt-theme-select"
    );

    if (select) {
        select.value = preference;
    }
}

export function getTheme() {
    return preference;
}

applyTheme();

systemTheme.addEventListener("change", () => {
    if (preference === "system") {
        applyTheme();
    }
});

export function createThemeControl() {
    const wrapper = document.createElement("div");
    wrapper.id = "viewbolt-theme-control";

    const select = document.createElement("select");
    select.id = "viewbolt-theme-select";
    select.setAttribute("aria-label", "Application theme");

    const themes = [
        ["system", "System"],
        ["light", "Light"],
        ["dark", "Dark"]
    ];

    for (const [value, label] of themes) {
        const option = document.createElement("option");

        option.value = value;
        option.textContent = label;

        select.appendChild(option);
    }

    select.value = preference;

    select.addEventListener("change", () => {
        setTheme(select.value);
    });

    wrapper.appendChild(select);
    return wrapper;
}

export function configureTheme(options = {}) {
    const properties = {
        primary_color: "--sx-primary",
        background_color: "--sx-background",
        secondary_background_color: "--sx-secondary",
        text_color: "--sx-text",
        border_color: "--sx-border",
        input_color: "--sx-input",
        font: "--sx-font"
    };

    const root = document.documentElement;

    for (const [key, property] of Object.entries(properties)) {
        const value = options[key];

        if (value != null) {
            root.style.setProperty(property, String(value));
        }
    }
}

export function resetTheme() {
    const properties = [
        "--sx-primary",
        "--sx-background",
        "--sx-secondary",
        "--sx-text",
        "--sx-border",
        "--sx-input",
        "--sx-font"
    ];

    for (const property of properties) {
        document.documentElement.style.removeProperty(property);
    }
}
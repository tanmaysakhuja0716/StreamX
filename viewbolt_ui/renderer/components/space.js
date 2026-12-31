export function renderSpace(element) {
    const box = document.createElement("div");

    const sizes = {
        small: "1rem",
        medium: "2rem",
        large: "4rem"
    };

    const size = element.size ?? element.value ?? "small";

    box.className = "viewbolt-space";

    if (size === "stretch") {
        box.style.flexGrow = "1";
    } else {
        box.style.height = typeof size === "number"
            ? `${size}px`
            : sizes[size] ?? "1rem";
    }

    return box;
}
export function renderWrite(element) {
    const wrapper = document.createElement("div");

    wrapper.className = "viewbolt-write";

    (element.values || []).forEach(value => {
        const item = document.createElement("div");

        if (typeof value === "object" && value !== null) {
            item.textContent = JSON.stringify(value);
        } else {
            item.textContent = String(value);
        }

        wrapper.appendChild(item);
    });

    return wrapper;
}
export function updateProgress(wrapper, value, text) {
    const progress = wrapper.querySelector("progress");
    const caption = wrapper.querySelector(".viewbolt-progress-text");

    if (typeof value !== "number" ||
        !Number.isFinite(value) ||
        value < 0 ||
        value > 100) {
        throw new Error("Invalid progress value");
    }

    progress.value = value > 1 ? value / 100 : value;

    if (text !== undefined) {
        caption.textContent = text ?? "";
        caption.hidden = !text;
    }
}

export function renderProgress(element) {
    const wrapper = document.createElement("div");
    const progress = document.createElement("progress");
    const caption = document.createElement("div");

    wrapper.className = "viewbolt-progress";
    caption.className = "viewbolt-progress-text";

    progress.max = 1;
    progress.style.width = "100%";

    wrapper.append(caption, progress);

    updateProgress(
        wrapper,
        element.value,
        element.text ?? ""
    );

    return wrapper;
}

export function renderFeedback(element, state) {
    const wrapper = document.createElement("div");
    const buttons = document.createElement("div");

    wrapper.className = "viewbolt-feedback";
    buttons.className = "viewbolt-feedback-buttons";

    const options = {
        stars: ["★", "★", "★", "★", "★"],
        faces: ["😞", "🙁", "😐", "🙂", "😄"],
        thumbs: ["👎", "👍"]
    }[element.options];

    if (!options) {
        throw new Error("Invalid feedback options");
    }

    function refresh() {
        [...buttons.children].forEach((button, index) => {
            const selected = state[element.id];

            const active = selected != null &&
                (element.options === "stars"
                    ? index <= selected
                    : index === selected);

            button.classList.toggle("active", active);
        });
    }

    options.forEach((option, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.textContent = option;
        button.disabled = Boolean(element.disabled);
        button.title = String(index + 1);

        button.addEventListener("click", () => {
            state[element.id] = index;
            refresh();
        });

        buttons.appendChild(button);
    });

    refresh();

    wrapper.appendChild(buttons);

    return wrapper;
}

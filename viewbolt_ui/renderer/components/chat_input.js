export function renderChatInput(element, widgetState) {
    const wrapper = document.createElement("div");
    const input = document.createElement("textarea");
    const button = document.createElement("button");

    wrapper.className = "viewbolt-chat-input";

    input.rows = 1;

    input.placeholder =
        element.placeholder || element.label || "Your message";

    input.disabled = Boolean(element.disabled);
    button.disabled = Boolean(element.disabled);

    if (element.max_chars != null) {
        input.maxLength = element.max_chars;
    }

    if (typeof element.height === "number") {
        input.style.minHeight = `${element.height}px`;
    }

    button.type = "button";
    button.textContent = "↑";

    function send() {
        if (element.disabled) return;

        const value = input.value.trim();

        if (!value) return;

        widgetState[element.id] = value;
        input.value = "";

        wrapper.dispatchEvent(
            new CustomEvent("viewbolt-chat-submit", {
                bubbles: true,
                detail: { value }
            })
        );
    }

    button.addEventListener("click", send);

    input.addEventListener("keydown", event => {
        if (
            event.key === "Enter" &&
            !event.shiftKey &&
            !event.isComposing
        ) {
            event.preventDefault();
            send();
        }
    });

    wrapper.append(input, button);

    return wrapper;
}

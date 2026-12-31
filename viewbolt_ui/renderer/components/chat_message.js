import { validateURL } from "../core/security.js";

export function renderChatMessage(element, state, renderChildren) {
    const wrapper = document.createElement("div");
    const avatar = document.createElement("div");
    const content = document.createElement("div");

    const role = element.role ?? "assistant";

    wrapper.className = "viewbolt-chat-message";
    wrapper.dataset.role = role;

    avatar.className = "viewbolt-chat-role";
    content.className = "viewbolt-chat-content";

    const value = element.avatar ??
        (["user", "human"].includes(role)
            ? "👤"
            : ["assistant", "ai"].includes(role)
                ? "🤖"
                : role.charAt(0).toUpperCase());

    if (typeof value === "string" &&
        /^https?:\/\//.test(value)) {

        const image = document.createElement("img");
        image.src = validateURL(value, "image");
        image.alt = role;

        avatar.appendChild(image);
    } else {
        avatar.textContent = value;
    }

    avatar.title = role;

    renderChildren(element.children || [], content);

    wrapper.append(avatar, content);

    return wrapper;
}

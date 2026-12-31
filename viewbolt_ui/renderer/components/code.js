export function renderCode(element) {
    const wrapper = document.createElement("div");
    const pre = document.createElement("pre");
    const code = document.createElement("code");
    const button = document.createElement("button");

    wrapper.style.position = "relative";
    wrapper.style.width = "100%";

    code.textContent = String(element.label ?? "").replace(/^\r?\n/, "");

    pre.style.paddingRight = "48px";
    pre.appendChild(code);

    button.type = "button";
    button.title = "Copy code";
    button.setAttribute("aria-label", "Copy code");

    Object.assign(button.style, {
        position: "absolute",
        top: "8px",
        right: "8px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: "30px",
        height: "30px",
        minHeight: "0",
        padding: "4px",
        border: "none",
        borderRadius: "6px",
        background: "transparent",
        color: "#e5e7eb",
        cursor: "pointer"
    });

    const copyIcon = `
        <svg width="17" height="17"
             viewBox="0 0 24 24"
             fill="none" stroke="currentColor"
             stroke-width="1.8"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">
            <rect x="8" y="8" width="12"
                  height="12" rx="2"/>
            <path d="M16 8V6a2 2 0 0 0-2-2H6
                     a2 2 0 0 0-2 2v8
                     a2 2 0 0 0 2 2h2"/>
        </svg>`;

    const checkIcon = `
        <svg width="17" height="17"
             viewBox="0 0 24 24"
             fill="none" stroke="currentColor"
             stroke-width="2"
             aria-hidden="true">
            <path d="m5 12 4 4L19 6"/>
        </svg>`;

    button.innerHTML = copyIcon;

    button.addEventListener("mouseenter", () => {
        button.style.background = "rgba(255,255,255,0.12)";
    });

    button.addEventListener("mouseleave", () => {
        button.style.background = "transparent";
    });

    let resetTimer;

    button.addEventListener("click", async event => {
        event.stopPropagation();

        clearTimeout(resetTimer);

        try {
            await navigator.clipboard.writeText(
                code.textContent
            );

            button.innerHTML = checkIcon;
            button.style.color = "#4ade80";
            button.title = "Copied!";
            button.setAttribute("aria-label", "Copied!");

        } catch (error) {
            button.title = "Copy failed";
            button.setAttribute("aria-label", "Copy failed");
            console.warn("ViewBolt clipboard:", error);
        }

        resetTimer = setTimeout(() => {
            button.innerHTML = copyIcon;
            button.style.color = "#e5e7eb";
            button.title = "Copy code";
            button.setAttribute("aria-label", "Copy code");
        }, 1500);
    });

    wrapper.append(pre, button);

    return wrapper;
}

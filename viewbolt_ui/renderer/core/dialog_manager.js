export function createDialogManager(context) {
    let activeDialog = null;

    return function dialog(...args) {
        const [a, k] = context.unpack(args);

        const title = k.title ?? a[0] ?? "Dialog";
        const width = k.width ?? "small";
        const dismissible = k.dismissible ?? true;

        return function decorate(fn) {
            return function (...parameters) {
                if (activeDialog) {
                    throw new Error("Only one dialog can be opened per run");
                }

                const modal = document.createElement("dialog");
                modal.className = "viewbolt-managed-dialog";

                const sizes = {
                    small: "500px",
                    medium: "750px",
                    large: "950px"
                };

                modal.style.width = sizes[width] ?? sizes.small;

                const header = document.createElement("div");
                header.className = "viewbolt-dialog-header";

                const heading = document.createElement("h2");
                heading.textContent = title;

                header.appendChild(heading);

                if (dismissible) {
                    const close = document.createElement("button");
                    close.type = "button";
                    close.textContent = "×";

                    close.onclick = () => modal.close();

                    header.appendChild(close);
                }

                const content = document.createElement("div");

                modal.append(header, content);

                modal.addEventListener("cancel", event => {
                    if (!dismissible) event.preventDefault();
                });

                modal.addEventListener("close", () => {
                    modal.remove();
                    if (activeDialog === modal) {
                        activeDialog = null;
                    }
                });

                activeDialog = modal;

                context.target().appendChild(modal);

                const execute = context.fragment(fn);

                const result = context.run(
                    content,
                    () => execute(...parameters)
                );

                requestAnimationFrame(() => {
                    if (modal.isConnected && !modal.open) {
                        modal.showModal();
                    }
                });

                return result;
            };
        };
    };
}

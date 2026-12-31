export function renderFileUploader(element, state) {
    const wrapper = document.createElement("div");
    const label = document.createElement("label");
    const input = document.createElement("input");
    const info = document.createElement("div");

    wrapper.className = "viewbolt-file-uploader";

    label.textContent = element.label;
    input.type = "file";
    input.accept = element.accept ?? "";
    input.disabled = Boolean(element.disabled);
    input.multiple = Boolean(element.accept_multiple_files);

    if (element.accept_multiple_files === "directory") {
        input.setAttribute("webkitdirectory", "");
    }

    function updateInfo() {
        info.replaceChildren();

        const selected = state[element.id];

        const files = Array.isArray(selected)
            ? selected
            : selected ? [selected] : [];

        if (!files.length) {
            info.textContent = "No file selected";
        }

        files.forEach(file => {
            const row = document.createElement("div");

            row.className = "viewbolt-uploaded-file";

            row.textContent =
                `${file.webkitRelativePath || file.name} — ` +
                `${(file.size / 1024).toFixed(1)} KB`;

            info.appendChild(row);
        });
    }

    input.addEventListener("change", event => {
        const files = Array.from(input.files);

        const limit = (element.max_upload_size ?? 200)
            * 1024 * 1024;

        const accepted = String(element.accept ?? "")
            .split(",")
            .map(value => value.trim().toLowerCase())
            .filter(Boolean);

        function isAccepted(file) {
            if (!accepted.length) return true;

            const name = file.name.toLowerCase();
            const mime = (file.type || "").toLowerCase();

            return accepted.some(rule => {
                if (rule.startsWith(".")) {
                    return name.endsWith(rule);
                }

                if (rule.endsWith("/*")) {
                    return mime.startsWith(rule.slice(0, -1));
                }

                return mime === rule;
            });
        }

        if (files.some(file => !isAccepted(file))) {
            event.stopPropagation();

            info.textContent = "Unsupported file type";
            input.value = "";

            return;
        }

        if (files.length > 100) {
            event.stopPropagation();
            info.textContent = "Maximum 100 files allowed";
            input.value = "";
            return;
        }

        const totalSize = files.reduce(
            (total, file) => total + file.size, 0
        );

        if (totalSize > 200 * 1024 * 1024) {
            event.stopPropagation();
            info.textContent = "Combined upload size exceeds 200 MiB";
            input.value = "";
            return;
        }

        if (files.some(file => file.size > limit)) {
            event.stopPropagation();

            info.textContent = "File exceeds upload size limit";
            input.value = "";

            return;
        }

        // Transcrypt renames these Python attributes. Keep the original
        // File identity for Blob reads, object URLs and multipart uploads.
        for (const file of files) {
            if (!Object.isExtensible(file)) continue;
            for (const [alias, prop] of [["py_name", "name"], ["py_metatype", "type"]]) {
                if (!(alias in file)) {
                    Object.defineProperty(file, alias, {get: () => file[prop]});
                }
            }
        }

        state[element.id] = input.multiple
            ? files
            : files[0] ?? null;

        updateInfo();
    });

    updateInfo();

    wrapper.append(label, input, info);

    return wrapper;
}

function safeURL(value) {
    try {
        const url = new URL(String(value));

        return ["http:", "https:"].includes(url.protocol)
            ? url.href
            : null;
    } catch {
        return null;
    }
}

export function isReadOnlyColumn(type) {
    return [
        "progress", "image", "json",
        "line_chart", "bar_chart", "area_chart"
    ].includes(type);
}

export function renderAdvancedCell(td, value, config) {
    const type = config.column_type;

    if (type === "progress") {
        const progress = document.createElement("progress");
        const label = document.createElement("span");

        const min = Number(config.min_value ?? 0);
        const max = Number(config.max_value ?? 100);
        const current = Number(value);

        progress.max = Math.max(max - min, 1);

        progress.value = Number.isFinite(current)
            ? Math.max(0, Math.min(max - min, current - min))
            : 0;

        progress.style.width = "100%";

        label.textContent = value == null
            ? ""
            : String(value);

        td.append(progress, label);

        return true;
    }

    if (type === "link") {
        const url = safeURL(value);

        if (!url) {
            td.textContent = value ?? "";
            return true;
        }

        const link = document.createElement("a");

        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        link.textContent =
            config.display_text ?? String(value);

        td.appendChild(link);

        return true;
    }

    if (type === "image") {
        const url = safeURL(value);

        if (!url) {
            td.textContent = "";
            return true;
        }

        const image = document.createElement("img");

        image.src = url;
        image.alt = "Table image";
        image.loading = "lazy";
        image.style.maxWidth = "100%";
        image.style.maxHeight = "80px";

        td.appendChild(image);

        return true;
    }

    if (type === "list") {
        td.textContent = Array.isArray(value)
            ? value.join(", ")
            : value ?? "";

        return true;
    }

    if (type === "json") {
        const code = document.createElement("code");

        code.textContent = JSON.stringify(value) ?? "";

        td.appendChild(code);

        return true;
    }

    if (["line_chart", "bar_chart", "area_chart"].includes(type)) {
        const values = Array.isArray(value)
            ? value.filter(v =>
                typeof v === "number" && Number.isFinite(v))
            : [];

        if (!values.length) return true;

        const ns = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(ns, "svg");

        svg.setAttribute("viewBox", "0 0 140 45");
        svg.setAttribute("width", "140");
        svg.setAttribute("height", "45");

        const min = Math.min(0, ...values);
        const max = Math.max(1, ...values);
        const range = max - min;

        const x = i => 3 + i * 134 /
            Math.max(values.length - 1, 1);

        const y = v => 42 - (v - min) / range * 39;

        const color = config.color ?? "#ff4b4b";

        if (type === "bar_chart") {
            const slot = 134 / values.length;

            values.forEach((v, i) => {
                const rect = document.createElementNS(ns, "rect");

                rect.setAttribute("x", 3 + i * slot);
                rect.setAttribute("y", Math.min(y(v), y(0)));
                rect.setAttribute("width", slot * 0.8);
                rect.setAttribute("height",
                    Math.max(1, Math.abs(y(v) - y(0))));
                rect.setAttribute("fill", color);

                svg.appendChild(rect);
            });
        } else {
            const points = values.map(
                (v, i) => `${x(i)},${y(v)}`
            ).join(" ");

            if (type === "area_chart") {
                const area = document.createElementNS(ns, "polygon");

                area.setAttribute("points",
                    `${x(0)},${y(0)} ${points} ${x(values.length - 1)},${y(0)}`);

                area.setAttribute("fill", color);
                area.setAttribute("opacity", "0.25");

                svg.appendChild(area);
            }

            const line = document.createElementNS(ns, "polyline");

            line.setAttribute("points", points);
            line.setAttribute("stroke", color);
            line.setAttribute("stroke-width", "2");
            line.setAttribute("fill", "none");

            svg.appendChild(line);
        }

        td.appendChild(svg);

        return true;
    }

    return false;
}

export function createVirtualGrid({
    wrapper,
    tbody,
    columns,
    rowCount,
    renderRow,
    rowHeight = 44
}) {
    const overscan = 10;

    let previousStart = -1;
    let previousEnd = -1;

    function spacer(height) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");

        tr.setAttribute("aria-hidden", "true");

        td.colSpan = Math.max(1, columns);
        td.style.height = `${height}px`;
        td.style.padding = "0";
        td.style.border = "0";

        tr.appendChild(td);

        return tr;
    }

    function render(force = false) {
        const count = rowCount();
        const viewport = wrapper.clientHeight || 400;

        const start = Math.min(
            Math.max(0, count - 1),
            Math.max(
                0,
                Math.floor(wrapper.scrollTop / rowHeight) - overscan
            )
        );

        const end = Math.min(
            count,
            start + Math.ceil(viewport / rowHeight) + overscan * 2
        );

        if (
            !force &&
            start === previousStart &&
            end === previousEnd
        ) return;

        previousStart = start;
        previousEnd = end;

        const batch = document.createDocumentFragment();

        if (start > 0) {
            batch.appendChild(spacer(start * rowHeight));
        }

        for (let i = start; i < end; i++) {
            const tr = renderRow(i);

            tr.style.height = `${rowHeight}px`;

            for (const td of tr.cells) {
                td.style.boxSizing = "border-box";
                td.style.height = `${rowHeight}px`;
                td.style.paddingTop = "0";
                td.style.paddingBottom = "0";
                td.style.whiteSpace = "nowrap";
                td.style.overflow = "hidden";
                td.style.textOverflow = "ellipsis";
            }

            batch.appendChild(tr);
        }

        if (end < count) {
            batch.appendChild(
                spacer((count - end) * rowHeight)
            );
        }

        tbody.replaceChildren(batch);

        wrapper.dataset.virtualRows = String(end - start);
        wrapper.dataset.totalRows = String(count);
    }

    wrapper.addEventListener("scroll", () => {
        render();
    }, { passive: true });

    return {
        render: () => render(true)
    };
}

const previews = new WeakMap();

export function registerLiveRender(buffer, root, isCurrent) {
    const mounted = new Map();

    function finish() {
        for (const item of mounted.values()) {
            item.preview.remove();

            if (item.original) {
                item.original.hidden = item.wasHidden;
            }
        }

        mounted.clear();
        previews.delete(buffer);
    }

    function flush(placeholder) {
        if (!isCurrent() || !root.isConnected) return;
        if (!placeholder || !buffer.contains(placeholder)) return;

        let source = placeholder;

        while (
            source.parentNode &&
            source.parentNode !== buffer
        ) {
            source = source.parentNode;
        }

        if (source.parentNode !== buffer) return;

        let item = mounted.get(source);

        if (!item) {
            const incoming = [...buffer.children];
            const position = incoming.indexOf(source);

            const existing = [...root.children].filter(
                node => !node.hasAttribute(
                    'data-viewbolt-live-preview'
                )
            );

            const key = source.dataset.viewboltRenderKey;

            const original = key
                ? existing.find(node =>
                    node.dataset.viewboltRenderKey === key
                )
                : null;

            const preview = document.createElement('div');

            preview.dataset.viewboltLivePreview = 'true';
            preview.setAttribute('inert', '');

            if (original) {
                original.before(preview);
            } else {
                let anchor = null;

                for (let i = position - 1; i >= 0; i--) {
                    const previousKey =
                        incoming[i].dataset.viewboltRenderKey;

                    if (!previousKey) continue;

                    anchor = existing.find(node =>
                        node.dataset.viewboltRenderKey === previousKey
                    );

                    if (anchor) break;
                }

                if (anchor) {
                    anchor.after(preview);
                } else {
                    root.insertBefore(
                        preview,
                        existing[position] ?? null
                    );
                }
            }

            item = {
                preview,
                original,
                wasHidden: original?.hidden ?? false
            };

            if (original) original.hidden = true;

            mounted.set(source, item);
        }

        const snapshot = source.cloneNode(true);

        snapshot.querySelectorAll(
            'audio, video, iframe, script'
        ).forEach(node => node.remove());

        snapshot.removeAttribute('id');

        snapshot.querySelectorAll('[id]').forEach(
            node => node.removeAttribute('id')
        );

        item.preview.replaceChildren(snapshot);
    }

    previews.set(buffer, flush);

    return finish;
}

export function flushLiveRender(root, placeholder) {
    previews.get(root)?.(placeholder);
}

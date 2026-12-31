import { releaseMedia } from './media.js';

const reusableTypes = new Set([
    'title',
    'header',
    'subheader',
    'text',
    'caption',
    'divider',
    'success',
    'info',
    'warning',
    'error',
    'metric',
    'progress',
    'image',
    'markdown',
    'code',
    'latex',
    'badge',
    'html'
]);

let lastStats = {};

function createStats() {
    return {
        reused: 0,
        unchanged: 0,
        patched: 0,
        inserted: 0,
        insertion_batches: 0,
        moved: 0,
        removed: 0,
        attributes_updated: 0,
        text_updated: 0,
        media_released: 0,
        duration_ms: 0
    };
}

function patchNode(oldNode, newNode, stats) {
    if (oldNode.isEqualNode(newNode)) {
        stats.unchanged++;
        return oldNode;
    }

    if (
        oldNode.nodeType !== newNode.nodeType ||
        oldNode.nodeName !== newNode.nodeName
    ) {
        oldNode.replaceWith(newNode);
        stats.removed++;
        stats.inserted++;
        return newNode;
    }

    if (oldNode.nodeType === Node.TEXT_NODE) {
        oldNode.nodeValue = newNode.nodeValue;
        stats.text_updated++;
        return oldNode;
    }

    if (!(oldNode instanceof Element)) {
        oldNode.replaceWith(newNode);
        stats.removed++;
        stats.inserted++;
        return newNode;
    }

    stats.patched++;

    for (const attr of [...oldNode.attributes]) {
        if (!newNode.hasAttribute(attr.name)) {
            oldNode.removeAttribute(attr.name);
            stats.attributes_updated++;
        }
    }

    for (const attr of newNode.attributes) {
        if (oldNode.getAttribute(attr.name) !== attr.value) {
            oldNode.setAttribute(attr.name, attr.value);
            stats.attributes_updated++;
        }
    }

    const children = Array.from(newNode.childNodes);

    let previous = oldNode.firstChild;

    for (const child of children) {
        if (previous) {
            const next = previous.nextSibling;

            patchNode(previous, child, stats);

            previous = next;
        } else {
            oldNode.appendChild(child);
            stats.inserted++;
        }
    }

    while (previous) {
        const next = previous.nextSibling;

        previous.remove();

        stats.removed++;

        previous = next;
    }

    return oldNode;
}

function createIndex(root) {
    const index = new Map();

    for (const node of root.querySelectorAll(
        '[data-viewbolt-render-key]'
    )) {
        const key = node.dataset.viewboltRenderKey;
        const type = node.dataset.viewboltType;

        if (key && reusableTypes.has(type)) {
            if (index.has(key)) {
                index.set(key, null);
            } else {
                index.set(key, node);
            }
        }
    }

    return index;
}

function findReusable(node, index) {
    if (!(node instanceof HTMLElement)) {
        return null;
    }

    const key = node.dataset.viewboltRenderKey;
    const type = node.dataset.viewboltType;

    if (!key || !reusableTypes.has(type)) {
        return null;
    }

    const previous = index.get(key);

    if (
        !previous ||
        previous.dataset.viewboltType !== type ||
        previous.nodeName !== node.nodeName
    ) {
        return null;
    }

    index.delete(key);

    return previous;
}

function reuseNestedElements(buffer, index, stats) {
    const incoming = buffer.querySelectorAll(
        '[data-viewbolt-render-key]'
    );

    for (const node of incoming) {
        if (node.parentNode === buffer) continue;

        if (!buffer.contains(node)) continue;

        const previous = findReusable(node, index);

        if (!previous) continue;

        patchNode(previous, node, stats);

        node.replaceWith(previous);

        stats.reused++;
        stats.moved++;
    }
}

export function reconcile(root, buffer) {
    const started = performance.now();

    const stats = createStats();

    const previousMedia = Array.from(
        root.querySelectorAll('audio, video')
    );

    const index = createIndex(root);

    reuseNestedElements(buffer, index, stats);

    const desired = Array.from(buffer.childNodes).map(node => {
        const previous = findReusable(node, index);

        if (!previous) return node;

        stats.reused++;

        return patchNode(previous, node, stats);
    });

    const desiredSet = new Set(desired);

    for (const node of Array.from(root.childNodes)) {
        if (!desiredSet.has(node)) {
            node.remove();
            stats.removed++;
        }
    }

    let cursor = root.firstChild;
    let position = 0;

    while (position < desired.length) {
        const node = desired[position];

        if (node === cursor) {
            cursor = cursor.nextSibling;
            position++;
            continue;
        }

        if (node.parentNode === root) {
            root.insertBefore(node, cursor);
            stats.moved++;
            position++;
            continue;
        }

        const batch = document.createDocumentFragment();

        while (position < desired.length) {
            const candidate = desired[position];

            if (candidate.parentNode === root) break;

            batch.appendChild(candidate);
            stats.inserted++;
            position++;
        }

        root.insertBefore(batch, cursor);
        stats.insertion_batches++;
    }

    for (const media of previousMedia) {
        if (!root.contains(media) && !media.isConnected) {
            releaseMedia(media);
            stats.media_released++;
        }
    }

    stats.duration_ms = Number(
        (performance.now() - started).toFixed(2)
    );

    lastStats = stats;
}

export function getReconcileStats() {
    return { ...lastStats };
}

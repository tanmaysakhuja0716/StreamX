/**
 * Synchronous blocks with private, read-only scalar lists. One instance per app mount.
 * No DOM access. The caller supplies initial widget readers and receives
 * buffered output descriptions. Rebuild on any source or graph change.
 */
const outputMethods = [
    "write", "text", "title", "header", "subheader", "caption", "success",
    "info", "warning", "error", "metric", "markdown", "divider",
    "badge", "code", "latex", "space", "progress", "image", "link_button",
    "set_page_config"
];

function scalar(value) {
    if (value === null || ["number", "string", "boolean"].includes(typeof value)) {
        return value;
    }
    throw new TypeError("Reactive blocks require synchronous scalar values");
}

function prepareGraph(graph, functions) {
    if (graph.fallback_reason) {
        throw new Error("Full rerun required: " + graph.fallback_reason);
    }
    if (graph.version !== 1 || !Array.isArray(graph.nodes) ||
        !Array.isArray(functions) || graph.nodes.length !== functions.length) {
        throw new Error("Graph and block functions do not match");
    }
    const inputs = new Map();
    const nodes = [];
    for (const [id, node] of graph.nodes.entries()) {
        if (id !== node.id || !["widget", "compute", "output"].includes(node.kind) ||
            typeof functions[id] !== "function" || !Array.isArray(node.parents) ||
            node.parents.length !== node.reads.length) {
            throw new Error("Invalid reactive node " + id);
        }
        if (node.kind === "widget") {
            if (!node.target || inputs.has(node.target) || node.parents.length) {
                throw new Error("Invalid widget node " + id);
            }
            inputs.set(node.target, id);
        }
        // Reconstruct forward edges from the ordered function arguments.
        for (const [pos, parent] of node.parents.entries()) {
            if (!Number.isInteger(parent) || parent < 0 || parent >= id ||
                nodes[parent].kind === "output" || nodes[parent].target !== node.reads[pos]) {
                throw new Error("Invalid dependency at node " + id);
            }
            nodes[parent].children.push(id);
        }
        nodes.push({ ...node, parents: [...node.parents], children: [], fn: functions[id] });
    }
    return { nodes, inputs };
}

// Keep the Transcrypt keyword marker so the adapter can use its normal
// argument unpacking and validation. Widget and computation values stay scalar.
function captureArguments(values) {
    const last = values[values.length - 1];
    if (last !== null && typeof last === "object" &&
            Object.prototype.hasOwnProperty.call(last, "__kwargtrans__")) {
        const options = Object.create(null);
        for (const [key, value] of Object.entries(last)) {
            if (key === "constructor" || key === "__kwargtrans__") continue;
            if (key.startsWith("__") || key === "prototype") {
                throw new TypeError("Invalid output option");
            }
            options[key] = scalar(value);
        }
        options.__kwargtrans__ = null;
        return Object.freeze([...values.slice(0, -1).map(scalar), Object.freeze(options)]);
    }
    return Object.freeze(values.map(scalar));
}

function captureOutput(node, args) {
    const records = [];
    const adapter = Object.create(null);

    Object.defineProperty(adapter, "hasOwnProperty", {
        value: Object.prototype.hasOwnProperty,
        enumerable: false
    });
    for (const method of outputMethods) {
        adapter[method] = (...values) => {
            records.push(Object.freeze({
                id: node.id, method, args: captureArguments(values)
            }));
        };
    }
    const result = node.fn(adapter, ...args);
    if (result != null) throw new Error("Invalid output block " + node.id);
    // Preserve the original record format for ordinary single outputs.
    // An empty array explicitly clears the previous branch.
    return records.length === 1 ? records[0] :
        Object.freeze({ id: node.id, items: Object.freeze(records) });
}

export function createReactiveRuntime(graph, functions) {
    const { nodes, inputs } = prepareGraph(graph, functions);
    const active = new Map();
    const values = new Map();
    const outputs = new Map();
    let mounted = false;
    let disposed = false;
    let running = false;
    let revision = 0;
    let pending = null;

    function check() {
        if (disposed) throw new Error("Reactive runtime disposed");
        if (running) throw new Error("Reentrant reactive update");
    }

    function changesFor(changes) {
        check();
        if (!mounted) throw new Error("Mount the runtime first");
        if (!changes || typeof changes !== "object" || Array.isArray(changes) ||
            ![Object.prototype, null].includes(Object.getPrototypeOf(changes))) {
            throw new TypeError("Expected a record of widget changes");
        }
        const batch = new Map();
        for (const [name, value] of Object.entries(changes)) {
            if (!inputs.has(name)) throw new Error("Unknown widget variable: " + name);
            batch.set(inputs.get(name), scalar(value));
        }
        return batch;
    }

    function transact(initial, batch, widgetAdapter) {
        check();
        running = true;
        try {
            const staged = new Map();
            const nextReads = new Map();
            const patches = [];
            const executed = [];
            const dirty = new Set();
            const read = id => staged.has(id) ? staged.get(id) : values.get(id);
            function stage(id, value) {
                if (nodes[id].internal_list === true) {
                    if (graph.planner !== "advanced" || nodes[id].kind !== "compute" ||
                        !Array.isArray(value)) {
                        throw new TypeError("Invalid internal reactive list");
                    }
                    for (const element of value) scalar(element);
                    Object.freeze(value);
                } else {
                    scalar(value);
                }
                // Two clicks are two distinct events even when both read true.
                if (!initial && Object.is(values.get(id), value) &&
                    !(nodes[id].pulse && value === true)) return;
                staged.set(id, value);
                for (const child of nodes[id].children) {
                    if (!active.has(child) || active.get(child).has(id)) dirty.add(child);
                }
            }

            for (const [id, value] of batch) stage(id, value);
            // IDs are topological. Visit each affected block at most once.
            // Expand once, then skip consumers whose direct parents stayed equal.
            let order;
            if (initial) {
                order = nodes.keys();
            } else {
                const reachable = new Set(dirty);
                for (const id of reachable) {
                    for (const child of nodes[id].children) reachable.add(child);
                }
                order = [...reachable].sort((a, b) => a - b);
            }
            for (const id of order) {
                if (!initial && !dirty.has(id)) continue;
                const node = nodes[id];
                const args = node.parents.map(read);
                if (node.track_reads) {
                    const used = new Set();
                    nextReads.set(id, used);
                    args.push((parent, value) => {
                        if (!node.parents.includes(parent)) throw new Error("Invalid tracked read");
                        used.add(parent);
                        return value;
                    });
                }
                executed.push(id);
                if (node.kind === "output") {
                    patches.push(captureOutput(node, args));
                } else {
                    const value = node.kind === "widget"
                        ? node.fn(widgetAdapter(id))
                        : node.fn(...args);
                    stage(id, value);
                }
            }
            // Until here neither committed values nor output records were touched.
            for (const [id, used] of nextReads) active.set(id, used);
            for (const [id, value] of staged) values.set(id, value);
            for (const patch of patches) outputs.set(patch.id, patch);
            if (initial || staged.size) revision++;
            mounted = true;
            return { revision, executed, outputs: patches };
        } finally {
            running = false;
        }
    }

    return {
        mount(widgetAdapter) {
            check();
            if (mounted) throw new Error("Reactive runtime already mounted");
            return transact(true, new Map(), widgetAdapter);
        },
        update(changes) {
            if (pending) throw new Error("Await pending scheduled changes first");
            return transact(false, changesFor(changes));
        },
        schedule(changes) {
            // Calls in the same synchronous turn share one promise. Last write wins.
            const entries = changesFor(changes);
            if (!pending) {
                const batch = new Map();
                const promise = Promise.resolve().then(() => {
                    pending = null;
                    return transact(false, batch);
                });
                pending = { batch, promise };
            }
            for (const [id, value] of entries) pending.batch.set(id, value);
            return pending.promise;
        },
        snapshot() {
            check();
            return {
                revision,
                values: Object.fromEntries(nodes.filter(n => !n.internal_list && values.has(n.id))
                    .map(n => [n.target, values.get(n.id)])),
                outputs: [...outputs.values()]
            };
        },
        dispose() {
            if (running) throw new Error("Cannot dispose during an update");
            disposed = true;
            active.clear();
            values.clear();
            outputs.clear();
            if (pending) pending.batch.clear();
        }
    };
}

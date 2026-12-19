import { createHttpSlots } from './reactive_http.js';
import { createReactiveRuntime } from './reactive_runtime.js';
import { createStreamlitAdapter } from './streamlit_adapter.js';
import { cancelScheduledRerun } from './scheduler.js';
import { reconcile } from './reconcile.js';
import { renderRuntimeError } from './runtime_error.js';

// Experimental single-page scalar apps only. Widget controls and their event
// handlers belong to the standard adapter and survive partial updates.
export function mountReactive({
    compiledApp, buffer, state, sessionState, renderedWidgets,
    widgetKeys, generation, fallback
}) {
    const graph = JSON.parse(compiledApp.sx_reactive_graph);
    const counters = new Map();
    const actions = [];
    const functions = graph.nodes.map(node => {
        const event = node.event;
        if (event?.role === 'state') {
            counters.set(node.target, event.key);
            return () => Object.hasOwn(sessionState, event.key)
                ? sessionState[event.key] : event.initial;
        }
        if (event?.role === 'button') {
            return ui => { ui.button(event.label); return false; };
        }
        return compiledApp.sx_reactive_blocks[node.id];
    });
    const runtime = createReactiveRuntime(graph, functions);
    const slots = new Map();
    const bindings = [];
    const errorSlot = document.createElement('div');
    errorSlot.hidden = true;
    let disposed = false;
    let changes = 0;
    const current = () => !disposed && generation === globalThis.__streamx_generation;

    const http = createHttpSlots(globalThis.__streamx_requests, current, (root, args) => {
        const next = document.createElement('div');
        createStreamlitAdapter(next, state, refresh, sessionState).write(...args);
        reconcile(root, next);
    }, renderRuntimeError);

    function publish(result, phase) {
        globalThis.__streamx_reactive = {
            mode: 'reactive',
            phase,
            generation,
            revision: result.revision,
            updates: changes,
            executed: [...result.executed],
            outputs: result.outputs.map(item => item.id),
            blocks: result.executed.map(id => {
                const { line, kind, target } = graph.nodes[id];
                return { id, line, kind, target };
            })
        };
    }

    function renderOutputs(records) {
        // Render offscreen first, using normal StreamX formatting and sanitization.
        const local = records.filter(record => !graph.nodes[record.id].http);
        const prepared = local.map(record => {
            const slot = slots.get(record.id);
            if (!slot) throw new Error('Missing output slot ' + record.id);
            const next = document.createElement('div');
            const adapter = createStreamlitAdapter(next, state, refresh, sessionState);
            for (const item of record.items ?? [record]) {
                adapter[item.method](...item.args);
            }
            for (const [i, child] of [...next.children].entries()) {
                child.dataset.streamxRenderKey = 'reactive/' + record.id + '/' + i;
            }
            return { slot, next };
        });
        for (const { slot, next } of prepared) reconcile(slot, next);
        for (const record of records) {
            const spec = graph.nodes[record.id].http;
            if (spec) http.bind(record.id, spec, slots.get(record.id), record.args);
        }
    }

    function syncSections(values) {
        for (const item of bindings) {
            if (!item.host) continue;
            const visible = Boolean(values[item.guard]);
            if (!visible && item.visible) {
                item.host.replaceChildren();
                state[item.key] = item.initial;
                item.control = null;
            }
            if (visible && !item.visible) {
                if (!item.control) {
                    const root = document.createElement('div');
                    const adapter = createStreamlitAdapter(
                        root, state, refresh, sessionState, renderedWidgets, widgetKeys
                    );
                    functions[item.id](adapter);
                    item.control = root.firstElementChild;
                    if (item.control?.dataset.streamxRenderKey !== item.key) {
                        throw new Error('Section widget identity changed');
                    }
                }
                item.host.appendChild(item.control);
            }
            item.visible = visible;
        }
    }

    // Mark this mount's callback only. Full reruns and fragments keep their delay.
    Object.defineProperty(refresh, "streamxReactiveCommit", { value: true });

    function refresh() {
        if (!current()) return;
        const values = Object.create(null);
        for (const { name, key, control, host, visible } of bindings) {
            if (host && !visible) continue;
            if (!control.isConnected || !Object.hasOwn(state, key)) {
                fallback(new Error('Reactive widget binding lost'));
                return;
            }
            values[name] = state[key];
        }

        for (const item of bindings) {
            if (item.host) {
                values[item.name] = values[item.guard] && item.visible
                    ? state[item.key] : item.initial;
            }
        }
        let result;
        try {
            // The adapter already coalesces input changes. Consume button
            // pulses synchronously so two clicks cannot share an update.
            const writes = new Map();
            for (const { key, event } of actions) {
                if (state[key] !== true) continue;
                state[key] = false;
                const slot = counters.get(event.state);
                const old = writes.has(slot) ? writes.get(slot) : sessionState[slot];
                const next = event.op === 'set' ? event.amount :
                    old + (event.op === 'add' ? event.amount : -event.amount);
                if (!Number.isSafeInteger(old) || !Number.isSafeInteger(next)) {
                    throw new RangeError('Counter requires safe integers');
                }
                values[event.state] = next;
                writes.set(slot, next);
            }
            result = runtime.update(values);
            for (const [key, value] of writes) sessionState[key] = value;
        } catch (error) {
            if (!current()) return;
            // The scheduler rolled back. Read every widget on the next event
            // so a correction can recover without publishing partial results.
            errorSlot.replaceChildren(renderRuntimeError(error));
            errorSlot.hidden = false;
            globalThis.__streamx_reactive = {
                mode: 'reactive', phase: 'error', generation,
                updates: changes, revision: runtime.snapshot().revision,
                executed: [], outputs: []
            };
            return;
        }
        if (!current()) return;
        try {
            syncSections(values);
            renderOutputs(result.outputs);
            errorSlot.replaceChildren();
            errorSlot.hidden = true;
            changes++;
            publish(result, 'update');
        } catch (error) {
            // Output rendering failed after a commit. Rebuild with runApp.
            fallback(error);
        }
    }

    function dispose() {
        disposed = true;
        http.dispose();
        if (globalThis.__streamx_reactive_http === http.stats) {
            delete globalThis.__streamx_reactive_http;
        }
        cancelScheduledRerun(refresh);
        runtime.dispose();
    }

    try {
        const widgetRoot = document.createElement('div');
        const adapter = createStreamlitAdapter(
            widgetRoot, state, refresh, sessionState, renderedWidgets, widgetKeys
        );
        const initial = runtime.mount(() => adapter);
        const controls = [...widgetRoot.children];
        const keys = [...renderedWidgets];
        let position = 0;
        // Each supported widget produces one top-level element and one ID.
        // Preserve source order when interleaving widgets and output slots.
        for (const node of graph.nodes) {
            if (node.kind === 'widget') {
                if (node.event?.role === 'state') continue;
                const control = controls[position++];
                if (node.event?.role === 'button') {
                    const key = control?.dataset.streamxRenderKey;
                    if (!key) throw new Error('Missing button identity');
                    actions.push({ key, event: node.event });
                    buffer.appendChild(control);
                    continue;
                }
                const key = keys[bindings.length];
                if (!control || !key || control.dataset.streamxRenderKey !== key ||
                    !Object.hasOwn(state, key)) {
                    throw new Error('Cannot bind reactive widget at line ' + node.line);
                }
                const item = { name: node.target, key, control };
                bindings.push(item);
                if (node.visible_if) {
                    item.id = node.id;
                    item.guard = node.visible_if;
                    item.initial = state[key];
                    item.host = document.createElement('div');
                    item.host.style.display = 'contents';
                    buffer.appendChild(item.host);
                } else {
                    buffer.appendChild(control);
                }
            } else if (node.kind === 'output') {
                const slot = document.createElement('div');
                slot.dataset.streamxReactiveOutput = String(node.id);
                slot.style.display = 'contents';
                slots.set(node.id, slot);
                buffer.appendChild(slot);
            }
        }
        if (controls.length !== position || keys.length !== bindings.length) {
            throw new Error('Unexpected reactive widget count');
        }
        syncSections(runtime.snapshot().values);
        renderOutputs(initial.outputs);
        if (counters.size) {
            const values = runtime.snapshot().values;
            for (const [name, key] of counters) {
                if (!Number.isSafeInteger(values[name])) throw new Error('Invalid counter');
                sessionState[key] = values[name];
            }
        }
        buffer.appendChild(errorSlot);
        publish(initial, 'mount');
        if (graph.nodes.some(n => n.http)) globalThis.__streamx_reactive_http = http.stats;
        return { dispose };
    } catch (error) {
        dispose();
        throw error;
    }
}

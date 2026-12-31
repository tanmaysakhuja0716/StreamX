import { createHttpSlots } from './reactive_http.js';
import { createWebSocket, createEventSource } from './websocket.js';
import { createReactiveRuntime } from './reactive_runtime.js';
import { createStreamlitAdapter } from './streamlit_adapter.js';
import { cancelScheduledRerun } from './scheduler.js';
import { reconcile } from './reconcile.js';
import { renderRuntimeError } from './runtime_error.js';

const numericMiss = Symbol('numeric fallback');

function guardInteger(value) {
    if (!Number.isSafeInteger(value) || value < 0 || value > 2147483647 ||
        Object.is(value, -0)) throw numericMiss;
    return value;
}

function guardedNumeric(original, fast, stats) {
    return function (...args) {
        try {
            const value = guardInteger(fast(args, guardInteger, Math.floor));
            stats.hits++;
            return value;
        } catch (error) {
            if (error !== numericMiss) throw error;
            stats.fallbacks++;
            return original.apply(this, args);
        }
    };
}

// Experimental single-page scalar apps only. Widget controls and their event
// handlers belong to the standard adapter and survive partial updates.
export function mountReactive({
    compiledApp, buffer, state, sessionState, renderedWidgets,
    widgetKeys, generation, fallback
}) {
    const graph = JSON.parse(compiledApp.sx_reactive_graph);
    const numeric = { eligible: 0, hits: 0, fallbacks: 0 };
    const counters = new Map();
    const callbacks = new Map();
    const actions = [];
    const pulses = [];
    const disabledBindings = [];
    function bindDisabled(node, control) {
        if (!node.disabled_by) return;
        const selector = 'button,input,select,textarea';
        const controls = control.matches(selector) ? [control] :
            [...control.querySelectorAll(selector)];
        if (!controls.length) throw new Error('Missing controls at line ' + node.line);
        disabledBindings.push({ name: node.disabled_by, controls });
    }
    function syncDisabled() {
        if (!disabledBindings.length) return;
        const { values } = runtime.snapshot();
        for (const { name, controls } of disabledBindings) {
            if (typeof values[name] !== 'boolean') {
                throw new Error('Reactive disabled expects a boolean');
            }
            for (const el of controls) {
                if (el.disabled !== values[name]) el.disabled = values[name];
            }
        }
    }
    const channels = new Map();
    const liveActions = new Map(Object.entries(graph.live?.actions ?? {}));
    let liveFrame = null;

    const dirtyChannels = new Set();
    const liveInputs = graph.nodes.filter(n => n.event?.role === "live");
    function snapshotField({channel, field, args}) {
        const handle = channels.get(channel);
        const value = field === "json_value" ? handle.json_value(...args) : handle[field];
        // The scalar planner never hands a mutable ArrayBuffer to Python.
        if (field === 'latest' && value instanceof ArrayBuffer) {
            throw new Error('Binary WebSocket reads require ordinary execution');
        }
        return value;
    }
    function liveChanged() {
        if (liveFrame !== null || disposed) return;
        liveFrame = requestAnimationFrame(() => {
            liveFrame = null;
            if (!current()) return;
            const values = Object.create(null);
            try {
                for (const node of liveInputs) {
                    if (dirtyChannels.has(node.event.channel)) {
                        values[node.target] = snapshotField(node.event);
                    }
                }
                dirtyChannels.clear();
            } catch (error) {
                fallback(error);
                return;
            }
            // Do not sample pending widget values or replay button effects on a push.
            let result;
            try {
                result = runtime.update(values);
            } catch (error) {
                showError(error);
                return;
            }
            try {
                syncDisabled();
                renderOutputs(result.outputs);
                if (result.executed.length) {
                    changes++;
                    publish(result, 'stream');
                }
            } catch (error) {
                fallback(error);
            }
        });
    }
    const functions = graph.nodes.map(node => {
        const event = node.event;
        if (event?.role === 'live') {
            return () => snapshotField(event);
        }
        if (event?.role === 'state') {
            counters.set(node.target, event.key);
            return () => {
                const value = Object.hasOwn(sessionState, event.key)
                    ? sessionState[event.key] : event.initial;
                if (typeof event.initial === 'boolean' ? typeof value !== 'boolean' :
                    !Number.isSafeInteger(value)) throw new Error('Invalid session value');
                return value;
            };
        }
        if (event?.role === 'button' && !node.pulse) {
            // Compatibility with old metadata whose block returned False.
            return ui => { ui.button(event.label); return false; };
        }
        const original = compiledApp.sx_reactive_blocks[node.id];
        const fast = compiledApp.sx_numeric_v1?.[node.id];
        if (node.kind !== 'compute' || node.track_reads || typeof fast !== 'function') {
            return original;
        }
        numeric.eligible++;
        return guardedNumeric(original, fast, numeric);
    });
    const runtime = createReactiveRuntime(graph, functions);
    const slots = new Map();
    const bindings = [];
    const errorSlot = document.createElement('div');
    errorSlot.hidden = true;
    let disposed = false;
    let changes = 0;
    const current = () => !disposed && generation === globalThis.__viewbolt_generation;

    const http = createHttpSlots(globalThis.__viewbolt_requests, current, (root, args) => {
        const next = document.createElement('div');
        createStreamlitAdapter(next, state, refresh, sessionState).write(...args);
        reconcile(root, next);
    }, renderRuntimeError);

    const textStats = { direct: 0, unchanged: 0 };
    function publish(result, phase) {
        globalThis.__viewbolt_reactive = {
            mode: 'reactive',
            phase,
            generation,
            revision: result.revision,
            updates: changes,
            planner: graph.planner || 'standard',
            dependencyEngine: graph.dependencyEngine,
            numeric: { ...numeric },
            textUpdates: { ...textStats },
            executed: [...result.executed],
            outputs: result.outputs.map(item => item.id),
            blocks: result.executed.map(id => {
                const { line, kind, target } = graph.nodes[id];
                return { id, line, kind, target };
            })
        };
    }

    function renderOutputs(records) {
        // Render offscreen first, using normal ViewBolt formatting and sanitization.
        const local = records.filter(record => !graph.nodes[record.id].http);
        const prepared = local.map(record => {
            const slot = slots.get(record.id);
            if (!slot) throw new Error('Missing output slot ' + record.id);
            const leaf = plainTextLeaf(slot, record);
            if (leaf) return { leaf, value: record.args[0] };
            const next = document.createElement('div');
            const adapter = createStreamlitAdapter(next, state, refresh, sessionState);
            for (const item of record.items ?? [record]) {
                adapter[item.method](...item.args);
            }
            for (const [i, child] of [...next.children].entries()) {
                child.dataset.viewboltRenderKey = 'reactive/' + record.id + '/' + i;
            }
            return { slot, next };
        });
        for (const { slot, next, leaf, value } of prepared) {
            if (!leaf) {
                reconcile(slot, next);
            } else if (leaf.data !== value) {
                leaf.data = value;
                textStats.direct++;
            } else {
                textStats.unchanged++;
            }
        }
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
                    if (item.control?.dataset.viewboltRenderKey !== item.key) {
                        throw new Error('Section widget identity changed');
                    }
                }
                item.host.appendChild(item.control);
            }
            item.visible = visible;
        }
    }

    // Mark this mount's callback only. Full reruns and fragments keep their delay.
    Object.defineProperty(refresh, "viewboltReactiveCommit", { value: true });

    // Consume one adapter event at a time. Never infer a callback from
    // a value diff: multiple events can arrive before a scheduled rerun.
    if (graph.planner === 'callbacks') {
        refresh.viewboltCallback = key => {
            const binding = callbacks.get(String(key));
            if (!binding) return false;
            if (current() && binding.control.isConnected && !binding.control.disabled) {
                cancelScheduledRerun(refresh);
                refresh(binding.ops);
            } else if (binding.pulse) {
                state[key] = false;
            }
            return true;
        };
    }

    function showError(error) {
        if (!current()) return;
        errorSlot.replaceChildren(renderRuntimeError(error));
        errorSlot.hidden = false;
        globalThis.__viewbolt_reactive = {
            mode: 'reactive', planner: graph.planner || 'standard', phase: 'error', generation,
            updates: changes, revision: runtime.snapshot().revision,
            executed: [], outputs: []
        };
    }

    function refresh(ops = []) {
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
            for (const { name, key, control } of pulses) {
                if (!control.isConnected) throw new Error('Missing reactive button');
                values[name] = state[key] === true && !control.disabled;
                state[key] = false;
            }
            function stageAction(event) {
                const slot = counters.get(event.state);
                if (slot === undefined) throw new Error('Unknown session action target');
                const old = writes.has(slot) ? writes.get(slot) : sessionState[slot];
                let next;
                switch (event.op) {
                    case 'set': next = event.amount; break;
                    case 'add': next = old + event.amount; break;
                    case 'sub': next = old - event.amount; break;
                    case 'toggle': next = !old; break;
                    default: throw new Error('Unknown session action');
                }
                if (typeof old === 'boolean' ? typeof next !== 'boolean' :
                    !Number.isSafeInteger(old) || !Number.isSafeInteger(next)) {
                    throw new RangeError('Invalid session update or counter overflow');
                }
                values[event.state] = next;
                writes.set(slot, next);
            }
            for (const op of ops) stageAction(op);
            for (const { key, control, event } of actions) {
                if (state[key] !== true) continue;
                state[key] = false;
                if (!control.isConnected || control.disabled) continue;
                for (const op of event.ops ?? [event]) stageAction(op);
            }
            result = runtime.update(values);
            for (const [key, value] of writes) sessionState[key] = value;
        } catch (error) {
            showError(error);
            return;
        }
        if (!current()) return;
        try {
            syncSections(values);
            syncDisabled();
            renderOutputs(result.outputs);
            errorSlot.replaceChildren();
            errorSlot.hidden = true;
            changes++;
            publish(result, 'update');
        } catch (error) {
            fallback(error);
            return;
        }
        // Run effects once per committed button pulse, never on a server event.
        // On send failure show the error without replaying the action.
        for (const [name, action] of liveActions) {
            if (values[name] !== true) continue;
            const handle = channels.get(action.channel);
            try {
                switch (action.operation) {
                    case "send":
                        handle.send(action.input ? values[action.input] : action.literal);
                        break;
                    case "clear_messages": handle.clear_messages(); break;
                    case "connect": handle.connect(); break;
                    case "reconnect": handle.reconnect(); break;
                    case "close": handle.close(); break;
                    default: throw new Error("Unrecognized connection action");
                }
            } catch (error) {
                showError(error);
            }
        }
    }

    function dispose() {
        disposed = true;
        if (liveFrame !== null) cancelAnimationFrame(liveFrame);
        channels.clear();
        http.dispose();
        if (globalThis.__viewbolt_reactive_http === http.stats) {
            delete globalThis.__viewbolt_reactive_http;
        }
        cancelScheduledRerun(refresh);
        runtime.dispose();
    }

    try {
        const widgetRoot = document.createElement('div');
        const adapter = createStreamlitAdapter(
            widgetRoot, state, refresh, sessionState, renderedWidgets, widgetKeys
        );
        for (const [name, spec] of Object.entries(graph.live?.channels ?? {})) {
            const open = spec.kind === 'sse' ? createEventSource : createWebSocket;
            const signal = () => {
                dirtyChannels.add(name);
                liveChanged();
            };
            signal.viewboltRealtime = true;
            channels.set(name, open(spec.url, spec.options, signal));
        }
        const initial = runtime.mount(() => adapter);
        const controls = [...widgetRoot.children];
        const keys = [...renderedWidgets];
        let position = 0;
        // Each supported widget produces one top-level element and one ID.
        // Preserve source order when interleaving widgets and output slots.
        for (const node of graph.nodes) {
            if (node.kind === 'widget') {
                if (node.event?.role === 'state' || node.event?.role === 'live') continue;
                const control = controls[position++];
                if (node.callback) {
                    const key = control?.dataset.viewboltRenderKey;
                    if (!key || callbacks.has(key)) throw new Error('Invalid callback binding');
                    callbacks.set(key, { control, pulse: node.pulse, ops: node.callback });
                }
                if (node.event?.role === 'button') {
                    const key = control?.dataset.viewboltRenderKey;
                    if (!key) throw new Error('Missing button identity');
                    bindDisabled(node, control);
                    actions.push({ key, control, event: node.event });
                    buffer.appendChild(control);
                    continue;
                }
                if (node.pulse) {
                    const key = control?.dataset.viewboltRenderKey;
                    if (!key || control.dataset.viewboltType !== 'button') {
                        throw new Error('Missing reactive button at line ' + node.line);
                    }
                    pulses.push({ name: node.target, key, control });
                    bindDisabled(node, control);
                    buffer.appendChild(control);
                    continue;
                }
                const key = keys[bindings.length];
                if (!control || !key || control.dataset.viewboltRenderKey !== key ||
                    !Object.hasOwn(state, key)) {
                    throw new Error('Cannot bind reactive widget at line ' + node.line);
                }
                if (node.visible_if && node.disabled_by) {
                    throw new Error('Section control with dynamic disabled');
                }
                bindDisabled(node, control);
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
                slot.dataset.viewboltReactiveOutput = String(node.id);
                slot.style.display = 'contents';
                slots.set(node.id, slot);
                buffer.appendChild(slot);
            }
        }
        if (controls.length !== position || keys.length !== bindings.length) {
            throw new Error('Unexpected reactive widget count');
        }
        syncSections(runtime.snapshot().values);
        syncDisabled();
        renderOutputs(initial.outputs);
        if (counters.size) {
            const values = runtime.snapshot().values;
            for (const [name, key] of counters) {
                sessionState[key] = values[name];
            }
        }
        buffer.appendChild(errorSlot);
        publish(initial, 'mount');
        if (graph.nodes.some(n => n.http)) globalThis.__viewbolt_reactive_http = http.stats;
        return { dispose };
    } catch (error) {
        dispose();
        throw error;
    }
}


// A single string st.text output has no markup or formatting options.
// Keep the adapter for initial mount, branch changes and other shapes.
function plainTextLeaf(slot, record) {
    if (record.method !== 'text' || record.args.length !== 1 ||
        typeof record.args[0] !== 'string' || record.args[0] === '' ||
        slot.childNodes.length !== 1) return null;
    const element = slot.firstChild;
    if (element?.tagName !== 'P' || element.dataset.viewboltType !== 'text' ||
        element.dataset.viewboltRenderKey !== 'reactive/' + record.id + '/0' ||
        element.childNodes.length !== 1 || element.firstChild.nodeType !== 3) return null;
    return element.firstChild;
}

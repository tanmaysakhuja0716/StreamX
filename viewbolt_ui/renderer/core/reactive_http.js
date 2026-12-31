import { createAsyncScheduler } from './reactive_async.js';

export function unpackRequest(spec, args) {
    const options = {};
    let i = spec.batchSize ?? 1;
    const target = spec.batchSize ? args.slice(0, i) : args[0];
    for (const [field, keys] of spec.fields) {
        options[field] = keys === null ? args[i++] :
            Object.fromEntries(keys.map(key => [key, args[i++]]));
    }
    return [target, options];
}

export function displayValues(spec, response) {
    return spec.parts.map(([kind, path, index]) => {
        if (kind === 'label') return path;
        const selected = spec.batchSize ? response[index] : response;
        if (kind !== 'json') return selected[kind];
        let value = selected.json();
        for (const key of path) {
            if (value == null || !Object.hasOwn(value, key)) {
                throw new Error('Missing JSON field: ' + key);
            }
            value = value[key];
        }
        return value;
    });
}

export function createHttpSlots(api, current, display, errorView) {
    const scheduler = createAsyncScheduler();
    const entries = new Map();
    const stats = { started: 0, completed: 0, failed: 0 };
    function bind(id, spec, host, args) {
        let item = entries.get(id);
        if (!item) {
            const output = document.createElement('div');
            item = { output, args, busy: false };
            entries.set(id, item);
            const run = async () => {
                if (!current() || (spec.button && item.busy)) return;
                const params = unpackRequest(spec, item.args);
                // Keep scheduler options distinct from a positional Python dict.
                Object.defineProperty(params[1], "__kwargtrans__", {value: true});
                item.busy = true;
                if (item.button) item.button.disabled = true;
                output.textContent = 'Loading…';
                stats.started++;
                try {
                    await scheduler.run(id, signal => {
                        const client = spec.library === "httpx2" ? globalThis.__viewbolt_httpx2 : api;
                        if (spec.batchSize || spec.method === "get") {
                            Object.defineProperty(params[1], Symbol.for("viewbolt.http.batchSignal"),
                                {value: signal});
                        }
                        return client[spec.method](...params);
                    }, response => {
                        if (!current()) return;
                        display(output, displayValues(spec, response));
                        stats.completed++;
                    });
                } catch (error) {
                    if (current()) {
                        stats.failed++;
                        output.replaceChildren(errorView(error));
                    }
                } finally {
                    if (spec.button) {
                        item.busy = false;
                        item.button.disabled = false;
                    }
                }
            };
            item.run = run;
            if (spec.button) {
                const button = document.createElement('button');
                button.type = 'button';
                button.textContent = spec.button;
                button.addEventListener('click', run);
                item.button = button;
                host.appendChild(button);
            }
            host.appendChild(output);
        }
        item.args = args;
        if (!spec.button) item.run();
    }
    return { bind, dispose: scheduler.dispose, stats: () => ({...stats, pending: scheduler.pending()}) };
}

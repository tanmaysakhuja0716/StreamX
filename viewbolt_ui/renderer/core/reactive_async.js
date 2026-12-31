// Latest result wins independently for each request slot.
// Work can forward the supplied signal when its transport supports abort.
export function createAsyncScheduler() {
    const active = new Map();
    let closed = false;

    function cancel(key) {
        const controller = active.get(key);
        if (!controller) return false;
        active.delete(key);
        controller.abort();
        return true;
    }

    async function run(key, work, commit) {
        if (closed) throw new Error('Scheduler disposed');
        const previous = active.get(key);
        const controller = new AbortController();
        active.set(key, controller);
        const current = () => !closed && active.get(key) === controller;
        previous?.abort();
        try {
            if (!current()) return false;
            let value;
            try {
                value = await work(controller.signal);
            } catch (error) {
                if (!current()) return false;
                throw error;
            }
            if (!current()) return false;
            // Commit synchronously, with no await between check and publication.
            commit(value);
            return true;
        } finally {
            if (current()) active.delete(key);
        }
    }

    function dispose() {
        closed = true;
        for (const key of [...active.keys()]) cancel(key);
    }

    return { run, cancel, dispose, pending: () => active.size };
}

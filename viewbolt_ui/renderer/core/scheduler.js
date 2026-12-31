const queues = new Map();

const MAX_WAIT = 500;

const stats = {
    requested: 0,
    merged: 0,
    executed: 0,
    cancelled: 0,
    forced: 0
};

export function scheduleRerun(rerun, delay = 150) {
    stats.requested++;

    const now = performance.now();
    const existing = queues.get(rerun);

    const firstRequested = existing
        ? existing.firstRequested
        : now;

    if (existing) {
        if (existing.timer !== null) clearTimeout(existing.timer);
        stats.merged++;
    }

    const remaining = Math.max(
        0,
        MAX_WAIT - (now - firstRequested)
    );

    const wait = Math.min(
        Math.max(0, delay),
        remaining
    );

    const forced = remaining < delay;

    const job = { timer: null, firstRequested };
    const run = () => {
        // A microtask cannot be unscheduled. Ignore stale and cancelled jobs.
        if (queues.get(rerun) !== job) return;
        queues.delete(rerun);

        stats.executed++;

        if (forced) {
            stats.forced++;
        }

        rerun();
    };

    queues.set(rerun, job);
    if (delay === 0 && rerun.viewboltReactiveCommit === true &&
        typeof queueMicrotask === 'function') {
        queueMicrotask(run);
    } else {
        job.timer = setTimeout(run, wait);
    }
}

export function cancelScheduledRerun(rerun) {
    const existing = queues.get(rerun);

    if (!existing) return;

    if (existing.timer !== null) clearTimeout(existing.timer);
    queues.delete(rerun);

    stats.cancelled++;
}

export function getSchedulerStats() {
    return {
        ...stats,
        pending: queues.size,
        merge_rate: stats.requested
            ? Number(
                (stats.merged / stats.requested * 100)
                    .toFixed(2)
            )
            : 0
    };
}

export function resetSchedulerStats() {
    for (const key of Object.keys(stats)) {
        stats[key] = 0;
    }
}

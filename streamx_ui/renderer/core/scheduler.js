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
        clearTimeout(existing.timer);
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

    const timer = setTimeout(() => {
        queues.delete(rerun);

        stats.executed++;

        if (forced) {
            stats.forced++;
        }

        rerun();
    }, wait);

    queues.set(rerun, {
        timer,
        firstRequested
    });
}

export function cancelScheduledRerun(rerun) {
    const existing = queues.get(rerun);

    if (!existing) return;

    clearTimeout(existing.timer);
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

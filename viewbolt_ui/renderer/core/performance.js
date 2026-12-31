const history = new Map();

const MAX_SAMPLES = 200;

export function recordPerformance(scope, metrics) {
    if (!history.has(scope)) {
        history.set(scope, []);
    }

    const samples = history.get(scope);

    samples.push({
        timestamp: Date.now(),
        ...metrics
    });

    if (samples.length > MAX_SAMPLES) {
        samples.shift();
    }
}

function summarize(values) {
    const sorted = [...values].sort((a, b) => a - b);

    const round = n => Number(n.toFixed(2));

    return {
        average: round(
            values.reduce((a, b) => a + b, 0) / values.length
        ),
        min: round(sorted[0]),
        max: round(sorted[sorted.length - 1]),
        p50: round(sorted[Math.ceil(sorted.length * 0.50) - 1]),
        p95: round(sorted[Math.ceil(sorted.length * 0.95) - 1]),
        latest: round(values[values.length - 1])
    };
}

export function getPerformanceReport() {
    const report = {};

    for (const [scope, samples] of history) {
        const metrics = new Set(
            samples.flatMap(sample => Object.keys(sample))
        );

        metrics.delete("timestamp");

        const result = {
            samples: samples.length
        };

        for (const metric of metrics) {
            const values = samples
                .map(sample => sample[metric])
                .filter(Number.isFinite);

            if (values.length) {
                result[metric] = summarize(values);
            }
        }

        report[scope] = result;
    }

    return report;
}

export function resetPerformance() {
    history.clear();
}

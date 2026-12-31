function numbers(data, minimum = 1) {
    const values = Array.from(data);

    if (values.length < minimum) {
        throw new Error("Insufficient statistical data");
    }

    if (!values.every(Number.isFinite)) {
        throw new Error("Expected finite numeric values");
    }

    return values;
}

function mean(data) {
    const values = numbers(data);

    return values.reduce((a, b) => a + b, 0)
        / values.length;
}

function median(data) {
    const values = numbers(data).sort((a, b) => a - b);
    const middle = Math.floor(values.length / 2);

    return values.length % 2
        ? values[middle]
        : (values[middle - 1] + values[middle]) / 2;
}

function multimode(data) {
    const counts = new Map();

    for (const value of data) {
        counts.set(value, (counts.get(value) ?? 0) + 1);
    }

    if (!counts.size) return [];

    const highest = Math.max(...counts.values());

    return [...counts.entries()]
        .filter(([value, count]) => count === highest)
        .map(([value]) => value);
}

function mode(data) {
    const result = multimode(data);

    if (!result.length) {
        throw new Error("No mode for empty data");
    }

    return result[0];
}

function variance(data, center = null) {
    const values = numbers(data, 2);
    const average = center ?? mean(values);

    return values.reduce(
        (sum, x) => sum + (x - average) ** 2, 0
    ) / (values.length - 1);
}

function pvariance(data, center = null) {
    const values = numbers(data);
    const average = center ?? mean(values);

    return values.reduce(
        (sum, x) => sum + (x - average) ** 2, 0
    ) / values.length;
}

export const statisticsBridge = {
    mean,
    fmean: mean,
    median,
    mode,
    multimode,
    variance,
    pvariance,

    stdev(data, center = null) {
        return Math.sqrt(variance(data, center));
    },

    pstdev(data, center = null) {
        return Math.sqrt(pvariance(data, center));
    },

    median_low(data) {
        const values = numbers(data).sort((a, b) => a - b);

        return values[Math.floor((values.length - 1) / 2)];
    },

    median_high(data) {
        const values = numbers(data).sort((a, b) => a - b);

        return values[Math.floor(values.length / 2)];
    },

    geometric_mean(data) {
        const values = numbers(data);

        if (values.some(x => x <= 0)) {
            throw new Error("Expected positive values");
        }

        return Math.exp(
            mean(values.map(Math.log))
        );
    },

    harmonic_mean(data) {
        const values = numbers(data);

        if (values.some(x => x < 0)) {
            throw new Error("Expected non-negative values");
        }

        if (values.includes(0)) return 0;

        return values.length /
            values.reduce((sum, x) => sum + 1 / x, 0);
    },

    covariance(x, y) {
        x = numbers(x, 2);
        y = numbers(y, 2);

        if (x.length !== y.length) {
            throw new Error("Data lengths must match");
        }

        const mx = mean(x);
        const my = mean(y);

        return x.reduce(
            (sum, value, i) =>
                sum + (value - mx) * (y[i] - my),
            0
        ) / (x.length - 1);
    },

    correlation(x, y) {
        x = numbers(x, 2);
        y = numbers(y, 2);

        const denominator =
            Math.sqrt(variance(x) * variance(y));

        if (!denominator) {
            throw new Error("Constant input");
        }

        return statisticsBridge.covariance(x, y)
            / denominator;
    }
};

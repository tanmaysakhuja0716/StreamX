let state = null;
let pythonValueError = null;
let pythonIndexError = null;

function fail(message) {
    throw pythonValueError
        ? pythonValueError(message)
        : new Error(message);
}

function random() {
    if (state === null) return Math.random();

    state = (state + 0x6D2B79F5) >>> 0;

    let t = state;

    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);

    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function randrange(start, stop, step = 1) {
    if (stop === undefined) {
        stop = start;
        start = 0;
    }

    if (![start, stop, step].every(Number.isSafeInteger)) {
        fail("Expected integer arguments");
    }

    if (step === 0) fail("Step cannot be zero");

    const count = Math.ceil((stop - start) / step);

    if (count <= 0) fail("Empty range");

    return start + Math.floor(random() * count) * step;
}

function shuffle(values) {
    for (let i = values.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [values[i], values[j]] = [values[j], values[i]];
    }
    return null;
}

export const randomBridge = {
    configurePythonTypes(ValueError, IndexError) {
        pythonValueError = ValueError;
        pythonIndexError = IndexError;
    },

    random,

    seed(value = null) {
        if (value === null) {
            state = null;
            return;
        }

        if (typeof value === "number") {
            state = value >>> 0;
        } else {
            let hash = 2166136261;

            for (const char of String(value)) {
                hash = Math.imul(
                    hash ^ char.charCodeAt(0),
                    16777619
                );
            }

            state = hash >>> 0;
        }
    },

    randint(a, b) {
        return randrange(a, b + 1);
    },

    randrange,

    uniform(a, b) {
        return a + (b - a) * random();
    },

    choice(values) {
        if (!values.length) {
            const message = "Cannot choose from empty sequence";
            throw pythonIndexError
                ? pythonIndexError(message)
                : new Error(message);
        }

        return values[Math.floor(random() * values.length)];
    },

    shuffle,

    sample(values, k) {
        if (!Number.isInteger(k) || k < 0 || k > values.length) {
            fail("Invalid sample size");
        }

        const copy = Array.from(values);
        shuffle(copy);

        return copy.slice(0, k);
    }
};


export function __pyTruthy(value) {
    if (value === null || value === undefined) {
        return false;
    }

    if (value === false || value === 0 || value === "") {
        return false;
    }

    if (Array.isArray(value)) {
        return value.length > 0;
    }

    if (typeof value === "object") {
        return Object.keys(value).length > 0;
    }

    return true;
}

export function __pyLen(value) {
    if (typeof value === "string" || Array.isArray(value)) {
        return value.length;
    }

    if (value && typeof value === "object") {
        return Object.keys(value).length;
    }

    throw new TypeError("Object has no len()");
}

export function __pyInt(value) {
    return Math.trunc(Number(value));
}

export function __pyBool(value) {
    return __pyTruthy(value);
}

export function __pyRound(value, digits = 0) {
    const factor = 10 ** digits;
    return Math.round(Number(value) * factor) / factor;
}

export function __pyFloorDiv(a, b) {
    return Math.floor(a / b);
}

export function __pyContains(container, value) {
    if (typeof container === "string" || Array.isArray(container)) {
        return container.includes(value);
    }

    if (container && typeof container === "object") {
        return Object.hasOwn(container, value);
    }

    return false;
}

export function* __pyRange(start, stop = undefined, step = 1) {
    if (stop === undefined) {
        stop = start;
        start = 0;
    }

    if (step === 0) {
        throw new RangeError("range() arg 3 must not be zero");
    }

    if (step > 0) {
        for (let i = start; i < stop; i += step) {
            yield i;
        }
    } else {
        for (let i = start; i > stop; i += step) {
            yield i;
        }
    }
}

export function __pyList(value = []) {
    return Array.from(value);
}

export function __pyDict(value = {}) {
    return Object.assign({}, value);
}

export function __pySet(value = []) {
    return new Set(value);
}

export function __pySum(values) {
    return Array.from(values).reduce((total, value) => total + value, 0);
}

export function __pyAny(values) {
    return Array.from(values).some(__pyTruthy);
}

export function __pyAll(values) {
    return Array.from(values).every(__pyTruthy);
}

export function __pySorted(values) {
    return Array.from(values).sort((a, b) => {
        if (typeof a === "number" && typeof b === "number") {
            return a - b;
        }

        return String(a).localeCompare(String(b));
    });
}

export function __pyReversed(values) {
    return Array.from(values).reverse();
}

export function __pyKeys(value) {
    return Object.keys(value);
}

export function __pyValues(value) {
    return Object.values(value);
}

export function __pyItems(value) {
    return Object.entries(value);
}

export function __pyGet(value, key, fallback = null) {
    return Object.hasOwn(value, key) ? value[key] : fallback;
}

export function __pyExtend(array, values) {
    array.push(...values);
}

export function __pyRemove(array, value) {
    const index = array.indexOf(value);

    if (index === -1) {
        throw new Error("Value not found in list");
    }

    array.splice(index, 1);
}

export function __pyCopy(value) {
    if (Array.isArray(value)) {
        return [...value];
    }

    if (value instanceof Set) {
        return new Set(value);
    }

    return { ...value };
}

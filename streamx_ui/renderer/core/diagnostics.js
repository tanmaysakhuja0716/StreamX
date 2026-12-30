import { pythonFrames } from './python_locations.js';

const history = [];

const MAX_HISTORY = 100;

let sequence = 0;

function safeString(value, fallback = "Unknown error") {
    if (value == null) return fallback;

    try {
        return String(value);
    } catch {
        return fallback;
    }
}

export function normalizeError(error) {
    let name = "Error";
    let message = "Unknown error";
    let stack = null;
    let widget = null;

    try {
        name = safeString(
            error?.__class__?.__name__ ??
            error?.name,
            "Error"
        );

        if (typeof error?.message === "string") {
            message = error.message;

        } else if (
            Array.isArray(error?.__args__) &&
            error.__args__.length
        ) {
            message = error.__args__
                .map(arg => safeString(arg))
                .join(", ");

        } else if (typeof error === "string") {
            message = error;

        } else {
            message = safeString(error);
        }

        if (typeof error?.stack === "string") {
            stack = error.stack;
        }

        widget = error?.widget ?? null;

    } catch {
        message = "Unable to decode exception";
    }

    return {
        name,
        message,
        stack,
        widget
    };
}

export function reportError(error, category = "runtime") {
    const normalized = normalizeError(error);

    const entry = {
        id: ++sequence,
        timestamp: new Date().toISOString(),
        category,
        ...normalized,
        pythonFrames: pythonFrames(error, normalized.stack)
    };

    history.push(entry);

    if (history.length > MAX_HISTORY) {
        history.shift();
    }

    return { ...entry };
}

export function getDiagnostics() {
    return history.map(entry => ({ ...entry }));
}

export function getLastError() {
    const entry = history.at(-1);

    return entry ? { ...entry } : null;
}

export function clearDiagnostics() {
    history.length = 0;
}

export function getDiagnosticStats() {
    const categories = {};

    for (const entry of history) {
        categories[entry.category] =
            (categories[entry.category] ?? 0) + 1;
    }

    return {
        total: history.length,
        categories,
        last_error: getLastError()
    };
}

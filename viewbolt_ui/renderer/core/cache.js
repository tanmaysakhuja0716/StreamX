const dataCache = new Map();
const resourceCache = new Map();

const DEFAULT_DATA_LIMIT = 256;
const DEFAULT_RESOURCE_LIMIT = 32;

const counters = {
    hits: 0,
    misses: 0,
    evictions: 0,
    expired: 0,
    invalidated: 0
};


function cloneHybridData(value, seen = new WeakMap()) {

    if (value === null || typeof value !== "object") {
        return value;
    }

    if (seen.has(value)) {
        return seen.get(value);
    }

    if (globalThis.viewbolt_is_remote?.(value)) {

        const handle = globalThis.viewbolt_encode(value);

        const response = globalThis.viewbolt_request({
            operation: "deepcopy",
            object_id: handle.__viewbolt_object__
        });

        const result = globalThis.viewbolt_decode(
            response.result
        );

        seen.set(value, result);

        return result;
    }

    if (Array.isArray(value)) {

        const result = new Array(value.length);

        seen.set(value, result);

        for (let i = 0; i < value.length; i++) {
            if (i in value) {
                result[i] = cloneHybridData(value[i], seen);
            }
        }

        return result;
    }

    const proto = Object.getPrototypeOf(value);

    if (proto === Object.prototype || proto === null) {

        const result = Object.create(proto);

        seen.set(value, result);

        for (const key of Object.keys(value)) {

            Object.defineProperty(result, key, {
                value: cloneHybridData(value[key], seen),
                enumerable: true,
                writable: true,
                configurable: true
            });
        }

        return result;
    }

    return structuredClone(value);
}

function copyCacheData(value) {
    try {
        return structuredClone(value);
    } catch (error) {
        if (error.name !== "DataCloneError") {
            throw error;
        }

        return cloneHybridData(value);
    }
}


function createHybridCacheKey(args) {

    const active = new WeakSet();
    let cacheable = true;

    function normalize(value) {

        if (value === null) {
            return ["null"];
        }

        const type = typeof value;

        if (type === "number") {
            return [
                "number",
                Object.is(value, -0) ? "-0" : String(value)
            ];
        }

        if (type === "string" || type === "boolean") {
            return [type, value];
        }

        if (type === "undefined") {
            return ["undefined"];
        }

        if (type !== "object") {
            cacheable = false;
            return null;
        }

        if (globalThis.viewbolt_is_remote?.(value)) {

            const handle = globalThis.viewbolt_encode(value);

            const response = globalThis.viewbolt_request({
                operation: "cache_key",
                object_id: handle.__viewbolt_object__
            });

            if (response.result === null) {
                cacheable = false;
                return null;
            }

            return ["python", response.result];
        }

        if (active.has(value)) {
            cacheable = false;
            return null;
        }

        active.add(value);

        let result;

        if (Array.isArray(value)) {
            result = ["array", value.map(normalize)];
        } else {

            const proto = Object.getPrototypeOf(value);

            if (proto !== Object.prototype && proto !== null) {
                cacheable = false;
                active.delete(value);
                return null;
            }

            result = [
                "object",
                Object.keys(value).map(
                    key => [key, normalize(value[key])]
                )
            ];
        }

        active.delete(value);

        return result;
    }

    const normalized = normalize(args);

    return cacheable
        ? JSON.stringify(normalized)
        : null;
}

function createDecorator(store, copyData) {
    function decorate(fn, options = {}) {
        const functionKey = JSON.stringify([
            fn.name,
            fn.toString()
        ]);

        if (!store.has(functionKey)) {
            store.set(functionKey, {
                entries: new Map(),
                generation: 0,
                lastCleanup: 0
            });
        }

        const record = store.get(functionKey);
        const cache = record.entries;

        const defaultLimit = copyData
            ? DEFAULT_DATA_LIMIT
            : DEFAULT_RESOURCE_LIMIT;

        const limit = options.max_entries == null
            ? defaultLimit
            : Number(options.max_entries);

        const ttl = options.ttl == null
            ? Infinity
            : Number(options.ttl) * 1000;

        if (!Number.isSafeInteger(limit) || limit < 0) {
            throw new Error("Invalid cache max_entries");
        }

        if (Number.isNaN(ttl) || ttl < 0) {
            throw new Error("Invalid cache TTL");
        }

        function cleanupExpired(now) {
            if (!Number.isFinite(ttl)) return;

            if (now - record.lastCleanup < 1000) return;

            record.lastCleanup = now;

            for (const [key, entry] of cache) {
                if (now - entry.time >= ttl) {
                    cache.delete(key);
                    counters.expired++;
                }
            }
        }

        function copy(value) {
            return copyData
                ? copyCacheData(value)
                : value;
        }

        function save(key, value, generation) {
            if (generation !== record.generation) {
                counters.invalidated++;
                return;
            }

            if (limit === 0 || ttl === 0) return;

            cache.delete(key);

            cache.set(key, {
                value: copy(value),
                time: Date.now()
            });

            while (cache.size > limit) {
                cache.delete(cache.keys().next().value);
                counters.evictions++;
            }
        }

        function wrapped(...args) {

            const key = createHybridCacheKey(args);

            if (key === null) {
                counters.misses++;
                return fn(...args);
            }

            const now = Date.now();

            cleanupExpired(now);

            const saved = cache.get(key);

            if (saved && now - saved.time < ttl) {
                counters.hits++;

                cache.delete(key);
                cache.set(key, saved);

                return copy(saved.value);
            }

            if (saved) {
                cache.delete(key);
                counters.expired++;
            }

            counters.misses++;

            const generation = record.generation;
            const result = fn(...args);

            if (result instanceof Promise) {
                return result.then(value => {
                    save(key, value, generation);
                    return value;
                });
            }

            save(key, result, generation);

            return result;
        }

        wrapped.clear = () => {
            record.generation++;
            cache.clear();
        };

        wrapped.py_clear = wrapped.clear;

        return wrapped;
    }

    function decorator(first = {}) {
        if (typeof first === "function") {
            return decorate(first);
        }

        const options = { ...first };

        delete options.__kwargtrans__;

        return fn => decorate(fn, options);
    }

    decorator.clear = () => {
        for (const record of store.values()) {
            record.generation++;
            record.entries.clear();
        }
    };

    decorator.py_clear = decorator.clear;

    return decorator;
}

export const cacheData = createDecorator(dataCache, true);

export const cacheResource = createDecorator(
    resourceCache, false
);

export function getCacheStats() {
    function stats(store) {
        let entries = 0;

        for (const record of store.values()) {
            entries += record.entries.size;
        }

        return {
            functions: store.size,
            entries
        };
    }

    return {
        data: stats(dataCache),
        resource: stats(resourceCache),
        ...counters
    };
}

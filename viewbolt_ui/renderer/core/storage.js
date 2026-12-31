import { jsonBridge } from './json.js';

export function createStorage(storage, namespace = 'viewbolt') {

    const prefix = `${namespace}:`;

    const warnedKeys = new Set();

    function warnSensitiveKey(key) {
        const name = String(key);

        const sensitive =
            /(?:^|_)(password|passwd|api_key|apikey|secret|private_key|access_token|refresh_token|auth_token|credentials?)(?:$|_)/i;

        if (
            sensitive.test(name) &&
            !warnedKeys.has(name)
        ) {
            warnedKeys.add(name);

            console.warn(
                "[ViewBolt Security Warning] " +
                "Possible sensitive data in browser storage. " +
                "Keep private credentials on your backend."
            );
        }
    }

    function accessStorage(operation) {
        try {
            return operation();
        } catch (error) {
            if (error.name === "SecurityError") {
                throw new Error(
                    "Browser storage access is blocked."
                );
            }

            throw error;
        }
    }

    function get(key, defaultValue = null) {
        const value = accessStorage(
            () => storage.getItem(prefix + String(key))
        );

        if (value === null) return defaultValue;

        try {
            return jsonBridge.loads(value);
        } catch {
            return defaultValue;
        }
    }

    function set(key, value) {
        warnSensitiveKey(key);

        const serialized = jsonBridge.dumps(
            value,
            { ensure_ascii: false }
        );

        try {
            storage.setItem(
                prefix + String(key),
                serialized
            );
        } catch (error) {
            if (error.name === "QuotaExceededError") {
                throw new Error(
                    "ViewBolt storage limit exceeded. Remove unused data."
                );
            }

            if (error.name === "SecurityError") {
                throw new Error(
                    "Browser storage access is blocked."
                );
            }

            throw error;
        }

        return value;
    }

    function remove(key) {
        accessStorage(
            () => storage.removeItem(prefix + String(key))
        );
    }

    function has(key) {
        return accessStorage(
            () => storage.getItem(prefix + String(key))
        ) !== null;
    }

    function keys() {
        const result = [];

        const length = accessStorage(
            () => storage.length
        );

        for (let i = 0; i < length; i++) {
            const key = accessStorage(
                () => storage.key(i)
            );

            if (key && key.startsWith(prefix)) {
                result.push(key.slice(prefix.length));
            }
        }

        return result;
    }

    function clear() {
        for (const key of keys()) {
            remove(key);
        }
    }

    function size() {
        return keys().length;
    }

    function values() {
        return keys().map(key => get(key));
    }

    function items() {
        return keys().map(key => [key, get(key)]);
    }

    function setdefault(key, value = null) {
        if (!has(key)) {
            set(key, value);
        }

        return get(key);
    }

    function pop(key, defaultValue = null) {
        const value = get(key, defaultValue);
        remove(key);
        return value;
    }

    return {
        get,
        py_get: get,
        set,
        remove,
        has,
        keys,
        py_keys: keys,
        clear,
        py_clear: clear,
        size,
        values,
        py_values: values,
        items,
        py_items: items,
        setdefault,
        py_setdefault: setdefault,
        pop,
        py_pop: pop
    };
}

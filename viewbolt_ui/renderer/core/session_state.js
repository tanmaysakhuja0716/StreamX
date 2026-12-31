export function createSessionState() {
    const data = Object.create(null);

    const has = key =>
        Object.prototype.hasOwnProperty.call(data, key);

    const methods = {

        toJSON() {
            return { ...data };
        },

        toString() {
            return JSON.stringify({ ...data });
        },

        valueOf() {
            return { ...data };
        },

        py_get(key, fallback = null) {
            return has(key) ? data[key] : fallback;
        },

        py_keys() {
            return Object.keys(data);
        },

        py_values() {
            return Object.values(data);
        },

        py_items() {
            return Object.entries(data);
        },

        py_update(values) {
            for (const key of Object.keys(values ?? {})) {
                data[key] = values[key];
            }
        },

        py_clear() {
            for (const key of Object.keys(data)) {
                delete data[key];
            }
        },

        py_pop(key, fallback = null) {
            if (!has(key)) return fallback;

            const value = data[key];
            delete data[key];

            return value;
        },

        py_setdefault(key, value = null) {
            if (!has(key)) {
                data[key] = value;
            }

            return data[key];
        },

        __getitem__(key) {
            return data[key];
        },

        __setitem__(key, value) {
            data[key] = value;
        },

        __delitem__(key) {
            delete data[key];
        },

        __contains__(key) {
            return has(key);
        },

        __len__() {
            return Object.keys(data).length;
        }
    };

    const aliases = {
        get: "py_get",
        keys: "py_keys",
        values: "py_values",
        items: "py_items",
        update: "py_update",
        clear: "py_clear",
        pop: "py_pop",
        setdefault: "py_setdefault"
    };

    return new Proxy(data, {
        get(target, key) {
            if (typeof key !== "string") {
                return undefined;
            }

            if (key.startsWith("__") && hasMethod(key)) {
                return methods[key];
            }

            if (has(key)) {
                return data[key];
            }

            const method = Object.hasOwn(aliases, key)
                ? aliases[key]
                : key;

            return hasMethod(method)
                ? methods[method]
                : undefined;
        },

        set(target, key, value) {
            data[key] = value;
            return true;
        },

        deleteProperty(target, key) {
            delete data[key];
            return true;
        },

        has(target, key) {
            return has(key);
        }
    });

    function hasMethod(key) {
        return Object.prototype.hasOwnProperty.call(
            methods, key
        );
    }
}
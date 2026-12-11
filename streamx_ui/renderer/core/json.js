let pythonDict = null;
let JSONDecodeError = null;

function convertJSON(value) {
    if (Array.isArray(value)) {
        return value.map(convertJSON);
    }

    if (value !== null && typeof value === "object") {
        const result = Object.fromEntries(
            Object.entries(value).map(
                ([key, item]) => [key, convertJSON(item)]
            )
        );

        return pythonDict ? pythonDict(result) : result;
    }

    return value;
}

function cleanValue(value, sortKeys = false) {
    if (Array.isArray(value)) {
        return value.map(item => cleanValue(item, sortKeys));
    }

    if (value !== null && typeof value === "object") {
        let keys = Object.keys(value).filter(
            key => typeof value[key] !== "function"
                && key !== "__kwargtrans__"
        );

        if (sortKeys) {
            keys.sort();
        }

        return Object.fromEntries(
            keys.map(key => [
                key,
                cleanValue(value[key], sortKeys)
            ])
        );
    }

    return value;
}

export const jsonBridge = {

    configurePythonTypes(dictFactory, ValueError, createClass) {
        pythonDict = dictFactory;

        JSONDecodeError = createClass(
            "JSONDecodeError",
            [ValueError],
            { __module__: "json" }
        );

        this.JSONDecodeError = JSONDecodeError;
    },

    dumps(value, ...args) {
        const options = args.at(-1) || {};

        const indent = options.indent ?? 0;
        const sortKeys = options.sort_keys ?? false;
        const ensureAscii = options.ensure_ascii ?? true;

        const cleaned = cleanValue(value, sortKeys);

        let result = JSON.stringify(
            cleaned,
            null,
            indent
        );

        if (result === undefined) {
            throw new Error("Value is not JSON serializable");
        }

        if (ensureAscii) {
            result = result.replace(
                /[\u007f-\uffff]/g,
                char => "\\u" + char.charCodeAt(0)
                    .toString(16)
                    .padStart(4, "0")
            );
        }

        return result;
    },

    loads(value) {
        let parsed;

        try {
            parsed = JSON.parse(value);
        } catch (error) {
            if (JSONDecodeError) {
                const exception = JSONDecodeError(error.message);
                exception.message = error.message;
                throw exception;
            }

            throw error;
        }

        return convertJSON(parsed);
    }
};

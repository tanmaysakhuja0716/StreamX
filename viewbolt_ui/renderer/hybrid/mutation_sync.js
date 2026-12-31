function isRemote(value) {
    return window.viewbolt_is_remote?.(value) === true;
}

function isHandle(value) {
    return (
        value !== null &&
        typeof value === "object" &&
        Object.prototype.hasOwnProperty.call(
            value, "__viewbolt_object__"
        )
    );
}

window.viewbolt_sync_value = function (original, updated) {
    if (isRemote(original)) {
        return isHandle(updated)
            ? window.viewbolt_decode(updated)
            : updated;
    }

    if (isHandle(updated)) {
        return window.viewbolt_decode(updated);
    }

    if (Array.isArray(updated)) {
        const target = Array.isArray(original)
            ? original
            : [];

        for (let i = 0; i < updated.length; i++) {
            target[i] = window.viewbolt_sync_value(
                target[i], updated[i]
            );
        }

        target.length = updated.length;

        return target;
    }

    if (updated && typeof updated === "object") {
        const target = (
            original &&
            typeof original === "object" &&
            !Array.isArray(original) &&
            !isRemote(original)
        ) ? original : {};

        for (const key of Object.keys(target)) {
            if (key.startsWith("__")) {
                continue;
            }

            if (!Object.prototype.hasOwnProperty.call(
                updated, key
            )) {
                delete target[key];
            }
        }

        for (const key of Object.keys(updated)) {
            if (
                ["__proto__", "constructor", "prototype"]
                    .includes(key)
            ) {
                continue;
            }

            target[key] = window.viewbolt_sync_value(
                target[key], updated[key]
            );
        }

        return target;
    }

    return updated;
};

window.viewbolt_sync_arguments = function (
    args, kwargs, response
) {
    const updatedArgs = response.updated_args || [];
    const updatedKwargs = response.updated_kwargs || {};

    for (let i = 0; i < args.length; i++) {
        if (isRemote(args[i])) {
            continue;
        }

        if (i < updatedArgs.length) {
            window.viewbolt_sync_value(
                args[i], updatedArgs[i]
            );
        }
    }

    for (const key of Object.keys(updatedKwargs)) {
        if (isRemote(kwargs[key])) {
            continue;
        }

        window.viewbolt_sync_value(
            kwargs[key], updatedKwargs[key]
        );
    }
};

const remoteObjects = new WeakMap();

window.streamx_is_remote = function(value) {
    return remoteObjects.has(value);
};
const proxyCache = new Map();

window.streamx_request = function (payload) {
    const response = JSON.parse(
        window.streamx_python(JSON.stringify(payload))
    );

    if (!response.success) {

        const error = new Error(response.error);

        error.pythonType = response.error_type;
        error.pythonMessage = response.error_message;
        error.zeroDivision = response.zero_division;
        error.pythonTypeError = response.type_error;
        error.pythonValueError = response.value_error;

        throw error;

    }

    return response;
};

window.streamx_encode = function (value) {
    if (value && typeof value === "object") {
        if (remoteObjects.has(value)) {
            return {
                __streamx_object__: remoteObjects.get(value)
            };
        }

        if (Array.isArray(value)) {
            return value.map(window.streamx_encode);
        }

        const result = Object.create(null);

        for (const key of Object.keys(value)) {
            result[key] = window.streamx_encode(value[key]);
        }

        return result;
    }

    return value;
};

window.streamx_invoke = function (payload, args, kwargs) {
    const response = window.streamx_request({
        ...payload,
        args: window.streamx_encode(args),
        kwargs: window.streamx_encode(kwargs)
    });

    window.streamx_sync_arguments(
        args, kwargs, response
    );

    return window.streamx_decode(response.result);
};

const finalizer =
    typeof FinalizationRegistry === "function" &&
    typeof WeakRef === "function"
        ? new FinalizationRegistry(id => {
            const current = proxyCache.get(id);

            if (current && current.deref()) {
                return;
            }

            proxyCache.delete(id);

            try {
                window.streamx_request({
                    operation: "release",
                    object_id: id
                });
            } catch (error) {
                if (globalThis.__streamx_debug) console.warn(error);
            }
        })
        : null;

window.streamx_decode = function (value) {
    if (
        !value ||
        typeof value !== "object" ||
        !Object.prototype.hasOwnProperty.call(
            value, "__streamx_object__"
        )
    ) {
        return value;
    }

    const id = value.__streamx_object__;

    const cached = proxyCache.get(id)?.deref();

    if (cached) {
        return cached;
    }

    let released = false;

    function request(payload) {
        if (released) {
            throw new Error("Python object released");
        }

        return window.streamx_request({
            object_id: id,
            ...payload
        });
    }

    function call(method, args = [], kwargs = {}) {
        if (released) {
            throw new Error("Python object released");
        }

        return window.streamx_invoke({
            object_id: id,
            function: method
        }, args, kwargs);
    }


    function protocol(action, extra = {}) {
        const response = request({
            operation: "protocol",
            action,
            ...extra
        });

        return window.streamx_decode(response.result);
    }

    function createRemoteIterator() {
        const iterator = protocol("iter");

        if (!window.streamx_is_remote(iterator)) {
            if (iterator?.[Symbol.iterator]) {
                return iterator[Symbol.iterator]();
            }

            throw new TypeError(
                "Python object did not return an iterator"
            );
        }

        let finished = false;

        return {
            next() {
                if (finished) {
                    return {
                        done: true,
                        value: undefined
                    };
                }

                const handle = window.streamx_encode(iterator);

                const response = window.streamx_request({
                    operation: "protocol",
                    action: "next",
                    object_id: handle.__streamx_object__
                });

                const result = response.result;

                if (result.done) {
                    finished = true;

                    return {
                        done: true,
                        value: undefined
                    };
                }

                return {
                    done: false,
                    value: window.streamx_decode(result.value)
                };
            },

            [Symbol.iterator]() {
                return this;
            }
        };
    }

    const proxy = new Proxy({}, {

        has(target, property) {
            if ([
                "__len__",
                "__str__",
                "__repr__",
                "__bool__",
                "__contains__",
                "__getitem__",
                "__setitem__"
            ].includes(property)) {
                return true;
            }

            if (property === Symbol.iterator) {
                return true;
            }

            return Reflect.has(target, property);
        },

        get(target, property) {

            if (property === Symbol.iterator) {
                return createRemoteIterator;
            }

            if (property === "__len__") {
                return () => protocol("len");
            }

            if (property === "__str__") {
                return () => protocol("str");
            }

            if (property === "__repr__") {
                return () => protocol("repr");
            }

            if (property === "__bool__") {
                return () => protocol("bool");
            }

            if (property === "__contains__") {
                return item => protocol("contains", {
                    item: window.streamx_encode(item)
                });
            }

            if (property === "__getitem__") {
                return key => protocol("getitem", {
                    key: window.streamx_encode(key)
                });
            }

            if (property === "__setitem__") {
                return (key, value) => protocol("setitem", {
                    key: window.streamx_encode(key),
                    value: window.streamx_encode(value)
                });
            }



            if (property === "hasOwnProperty") {
                return key =>
                    Object.prototype.hasOwnProperty.call(
                        target, key
                    );
            }

            if (
                property === "__class__" ||
                property === "__kwargtrans__"
            ) {
                return undefined;
            }

            if (
                typeof property !== "string" ||
                ["then", "toJSON", "toString", "valueOf",
                 "constructor", "__proto__"].includes(property)
            ) {
                return undefined;
            }

            if (property === "__release__") {
                return () => {
                    if (!released) {
                        request({operation: "release"});
                        released = true;
                        proxyCache.delete(id);
                        finalizer?.unregister(proxy);
                    }
                };
            }

            if (property === "__call_kwargs__") {
                return call;
            }

            const member = request({
                operation: "member",
                attribute: property
            }).result;

            if (member.kind === "method") {
                return (...args) => {
                    let kwargs = {};

                    const last = args[args.length - 1];

                    if (
                        last &&
                        typeof last === "object" &&
                        Object.prototype.hasOwnProperty.call(
                            last, "__kwargtrans__"
                        )
                    ) {
                        const transferred = args.pop();

                        for (const key of Object.keys(transferred)) {
                            if (key !== "__kwargtrans__") {
                                kwargs[key] = transferred[key];
                            }
                        }
                    }

                    return call(property, args, kwargs);
                };
            }

            return window.streamx_decode(member.value);
        },

        set(target, property, value) {
            request({
                operation: "set",
                attribute: property,
                value: window.streamx_encode(value)
            });

            return true;
        }
    });

    remoteObjects.set(proxy, id);

    if (finalizer) {
        proxyCache.set(id, new WeakRef(proxy));
        finalizer.register(proxy, id, proxy);
    }

    return proxy;
};

window.streamx_method_call = function (
    object, method, args, kwargs
) {
    if (remoteObjects.has(object)) {
        return object.__call_kwargs__(
            method, args, kwargs
        );
    }

    throw new Error(
        "Native keyword method routing is unsupported here"
    );
};



window.streamx_binary_operation = function(
    op, a, b, zeroError, typeError, valueError
) {
    try {
        const response = window.streamx_request({
            operation: "binary",
            operator: op,
            left: window.streamx_encode(a),
            right: window.streamx_encode(b)
        });

        return window.streamx_decode(response.result);

    } catch (error) {

        const message = error.pythonMessage || error.message;

        if (
            (error.zeroDivision ||
             error.pythonType === "DivisionByZero") &&
            typeof zeroError === "function"
        ) {
            throw zeroError(message);
        }

        if (
            error.pythonTypeError &&
            typeof typeError === "function"
        ) {
            throw typeError(message);
        }

        if (
            error.pythonValueError &&
            typeof valueError === "function"
        ) {
            throw valueError(message);
        }

        throw error;
    }
};



window.streamx_unary_operation = function(op, value) {
    const response = window.streamx_request({
        operation: "unary",
        operator: op,
        value: window.streamx_encode(value)
    });

    return window.streamx_decode(response.result);
};


window.streamx_lazy_iterable = function(value) {

    const iterator = value[Symbol.iterator]();

    let position = 0;
    let current;
    let ready = false;
    let finished = false;

    function prepare() {
        if (ready || finished) {
            return;
        }

        const result = iterator.next();

        if (result.done) {
            finished = true;
            return;
        }

        current = result.value;
        ready = true;
    }

    return {
        __len__() {
            prepare();
            return finished ? position : position + 1;
        },

        __getitem__(index) {
            prepare();

            if (finished || index !== position) {
                throw new Error(
                    "Invalid lazy iterator access"
                );
            }

            const result = current;

            current = undefined;
            ready = false;
            position++;

            return result;
        }
    };
};

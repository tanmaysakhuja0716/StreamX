function flatten(data) {
    return Array.isArray(data)
        ? data.flat(Infinity)
        : [data];
}

function shapeOf(data) {
    if (!Array.isArray(data)) return [];

    if (!data.length) return [0];

    const child = shapeOf(data[0]);

    for (const value of data) {
        if (JSON.stringify(shapeOf(value)) !==
            JSON.stringify(child)) {
            throw new Error("Inconsistent array shape");
        }
    }

    return [data.length, ...child];
}

function product(values) {
    return values.reduce((a, b) => a * b, 1);
}

function reshapeData(values, shape) {
    let index = 0;

    function build(level) {
        if (level === shape.length) {
            return values[index++];
        }

        return Array.from(
            { length: shape[level] },
            () => build(level + 1)
        );
    }

    return build(0);
}

function unwrap(value) {
    return value?._numpy_array
        ? value.tolist()
        : value;
}

function calculate(a, b, operation) {
    a = unwrap(a);
    b = unwrap(b);

    const sa = shapeOf(a);
    const sb = shapeOf(b);

    const rank = Math.max(sa.length, sb.length);

    const pa = [
        ...Array(rank - sa.length).fill(1),
        ...sa
    ];

    const pb = [
        ...Array(rank - sb.length).fill(1),
        ...sb
    ];

    const target = pa.map((x, i) => {
        const y = pb[i];

        if (x === y) return x;
        if (x === 1) return y;
        if (y === 1) return x;

        throw new Error("Incompatible broadcasting shapes");
    });

    function get(data, shape, indices) {
        const offset = rank - shape.length;

        for (let i = 0; i < shape.length; i++) {
            data = data[
                shape[i] === 1 ? 0 : indices[offset + i]
            ];
        }

        return data;
    }

    function build(level, indices) {
        if (level === rank) {
            return operation(
                get(a, sa, indices),
                get(b, sb, indices)
            );
        }

        return Array.from(
            { length: target[level] },
            (_, i) => build(level + 1, [...indices, i])
        );
    }

    if (product(target) > 10000000) {
        throw new Error("Broadcast array size limit exceeded");
    }

    return build(0, []);
}

function array(data) {
    data = unwrap(data);

    const shape = shapeOf(data);
    const values = flatten(data);

    if (!values.every(x => typeof x === "number")) {
        throw new Error("Expected numeric array");
    }

    const result = {
        _numpy_array: true,

        shape,
        ndim: shape.length,
        size: values.length,
        dtype: "float64",

        tolist() {
            return reshapeData(values, shape);
        },

        __len__() {
            return shape[0] ?? 0;
        },

        __getitem__(index) {
            const source = this.tolist();

            if (Array.isArray(index)) {
                let current = source;

                for (let i of index) {
                    if (i < 0) i += current.length;
                    current = current[i];
                }

                return Array.isArray(current)
                    ? array(current)
                    : current;
            }

            if (index < 0) index += source.length;

            const value = source[index];

            return Array.isArray(value)
                ? array(value)
                : value;
        },

        *[Symbol.iterator]() {
            for (const value of this.tolist()) {
                yield Array.isArray(value)
                    ? array(value)
                    : value;
            }
        },

        sum() {
            return values.reduce((a, b) => a + b, 0);
        },

        mean() {
            return this.sum() / values.length;
        },

        min() {
            return values.reduce(
                (a, b) => Math.min(a, b), Infinity
            );
        },

        max() {
            return values.reduce(
                (a, b) => Math.max(a, b), -Infinity
            );
        },

        var() {
            const average = this.mean();

            return values.reduce(
                (sum, x) => sum + (x - average) ** 2,
                0
            ) / values.length;
        },

        std() {
            return Math.sqrt(this.var());
        },

        reshape(...dimensions) {
            let target = dimensions.length === 1 &&
                Array.isArray(dimensions[0])
                ? [...dimensions[0]]
                : [...dimensions];

            const unknown = target.indexOf(-1);

            if (unknown !== -1) {
                const known = target.filter(x => x !== -1);
                target[unknown] =
                    values.length / product(known);
            }

            if (
                !target.every(x =>
                    Number.isInteger(x) && x >= 0
                ) ||
                product(target) !== values.length
            ) {
                throw new Error("Invalid reshape dimensions");
            }

            return array(reshapeData(values, target));
        },

        flatten() {
            return array([...values]);
        },

        transpose() {
            if (shape.length === 1) {
                return array([...values]);
            }

            if (shape.length !== 2) {
                throw new Error("Only 2D transpose supported");
            }

            const source = this.tolist();

            return array(Array.from(
                { length: shape[1] },
                (_, column) =>
                    source.map(row => row[column])
            ));
        },

        __add__(other) {
            return array(calculate(
                this, other, (a, b) => a + b
            ));
        },

        __sub__(other) {
            return array(calculate(
                this, other, (a, b) => a - b
            ));
        },

        __mul__(other) {
            return array(calculate(
                this, other, (a, b) => a * b
            ));
        },

        __truediv__(other) {
            return array(calculate(
                this, other, (a, b) => a / b
            ));
        },

        __pow__(other) {
            return array(calculate(
                this, other, (a, b) => a ** b
            ));
        },

        __str__() {
            return JSON.stringify(this.tolist());
        },

        toString() {
            return this.__str__();
        }
    };

    Object.defineProperty(result, "T", {
        get: () => result.transpose()
    });

    return attachAxisMethods(result);
}

function filled(shape, value) {
    shape = Array.isArray(shape) ? shape : [shape];

    if (!shape.every(x =>
        Number.isInteger(x) && x >= 0
    )) {
        throw new Error("Invalid shape");
    }

    const size = product(shape);

    if (size > 10000000) {
        throw new Error("Array size limit exceeded");
    }

    return array(reshapeData(
        Array(size).fill(value),
        shape
    ));
}

function arange(start, stop, step = 1) {
    if (stop === undefined) {
        stop = start;
        start = 0;
    }

    if (![start, stop, step].every(Number.isFinite)
        || step === 0) {
        throw new Error("Invalid arange arguments");
    }

    const count = Math.max(
        0, Math.ceil((stop - start) / step)
    );

    if (count > 10000000) {
        throw new Error("Array size limit exceeded");
    }

    return array(Array.from(
        { length: count },
        (_, i) => start + i * step
    ));
}

function linspace(start, stop, num = 50) {
    if (typeof num === "object") {
        num = num.num ?? 50;
    }

    if (!Number.isInteger(num) ||
        num < 0 || num > 10000000) {
        throw new Error("Invalid sample count");
    }

    return array(Array.from(
        { length: num },
        (_, i) => num === 1
            ? start
            : start + i * (stop - start) / (num - 1)
    ));
}

function unary(data, operation) {
    return array(calculate(
        data, 0, value => operation(value)
    ));
}

export const numpyBridge = {
    array,
    asarray: array,
    arange,
    linspace,

    zeros: shape => filled(shape, 0),
    ones: shape => filled(shape, 1),
    full: (shape, value) => filled(shape, value),

    eye(n) {
        return array(Array.from(
            { length: n },
            (_, i) => Array.from(
                { length: n },
                (_, j) => i === j ? 1 : 0
            )
        ));
    },

    sum: data => array(data).sum(),
    mean: data => array(data).mean(),
    min: data => array(data).min(),
    max: data => array(data).max(),
    std: data => array(data).std(),
    var: data => array(data).var(),

    median(data) {
        const values = flatten(unwrap(data))
            .sort((a, b) => a - b);

        const i = Math.floor(values.length / 2);

        return values.length % 2
            ? values[i]
            : (values[i - 1] + values[i]) / 2;
    },

    sqrt: data => unary(data, Math.sqrt),
    abs: data => unary(data, Math.abs),
    exp: data => unary(data, Math.exp),
    log: data => unary(data, Math.log),
    sin: data => unary(data, Math.sin),
    cos: data => unary(data, Math.cos),

    add: (a, b) => array(calculate(a, b, (x,y) => x+y)),
    subtract: (a, b) => array(calculate(a,b,(x,y) => x-y)),
    multiply: (a, b) => array(calculate(a,b,(x,y) => x*y)),
    divide: (a, b) => array(calculate(a,b,(x,y) => x/y)),

    concatenate(arrays) {
        return array(arrays.flatMap(unwrap));
    },

    dot(a, b) {
        a = flatten(unwrap(a));
        b = flatten(unwrap(b));

        if (a.length !== b.length) {
            throw new Error("Incompatible vector sizes");
        }

        return a.reduce(
            (sum, value, i) => sum + value * b[i],
            0
        );
    },

    pi: Math.PI,
    e: Math.E,
    nan: NaN,
    inf: Infinity
};

function matrixMultiply(a, b) {
    a = array(a);
    b = array(b);

    if (a.ndim !== 2 || b.ndim !== 2) {
        throw new Error("Expected two matrices");
    }

    if (a.shape[1] !== b.shape[0]) {
        throw new Error("Incompatible matrix dimensions");
    }

    const x = a.tolist();
    const y = b.tolist();

    return array(x.map(row =>
        Array.from(
            { length: b.shape[1] },
            (_, column) => row.reduce(
                (sum, value, i) =>
                    sum + value * y[i][column],
                0
            )
        )
    ));
}

let numpySeed = null;

function numpyRandom() {
    if (numpySeed === null) return Math.random();

    numpySeed = (numpySeed + 0x6D2B79F5) >>> 0;

    let t = numpySeed;

    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);

    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function generateRandom(shape, generator) {
    if (!shape.length) return generator();

    if (!shape.every(x =>
        Number.isSafeInteger(x) && x >= 0
    )) {
        throw new Error("Invalid random array shape");
    }

    const size = product(shape);

    if (size > 1000000) {
        throw new Error("Random array size limit exceeded");
    }

    return array(reshapeData(
        Array.from({ length: size }, generator),
        shape
    ));
}

Object.assign(numpyBridge, {
    matmul: matrixMultiply,

    unique(data) {
        return array(
            [...new Set(flatten(unwrap(data)))]
                .sort((a,b) => a-b)
        );
    },

    sort(data) {
        return array(
            flatten(unwrap(data)).sort((a,b) => a-b)
        );
    },

    cumsum(data) {
        let total = 0;

        return array(
            flatten(unwrap(data)).map(x => total += x)
        );
    },

    clip(data, minimum, maximum) {
        return unary(data, x =>
            Math.min(maximum, Math.max(minimum, x))
        );
    },

    round(data, decimals = 0) {
        const factor = 10 ** decimals;

        return unary(data, x => {
            const scaled = x * factor;
            const lower = Math.floor(scaled);

            const rounded = scaled - lower === 0.5
                ? (lower % 2 === 0 ? lower : lower + 1)
                : Math.round(scaled);

            return rounded / factor;
        });
    },

    argmax(data) {
        const values = flatten(unwrap(data));

        if (!values.length) {
            throw new Error("Empty array");
        }

        return values.reduce(
            (best, value, i) =>
                value > values[best] ? i : best,
            0
        );
    },

    argmin(data) {
        const values = flatten(unwrap(data));

        if (!values.length) {
            throw new Error("Empty array");
        }

        return values.reduce(
            (best, value, i) =>
                value < values[best] ? i : best,
            0
        );
    },

    random: {
        seed(value = null) {
            numpySeed = value === null
                ? null
                : Number(value) >>> 0;
        },

        rand(...shape) {
            return generateRandom(shape, numpyRandom);
        },

        random(size = null) {
            const shape = size === null
                ? []
                : Array.isArray(size) ? size : [size];

            return generateRandom(shape, numpyRandom);
        },

        randint(low, high = null, size = null) {
            if (high && typeof high === "object") {
                size = high.size ?? null;
                high = high.high ?? null;
            }

            if (size && typeof size === "object" &&
                !Array.isArray(size)) {
                size = size.size ?? null;
            }

            if (high === null) {
                high = low;
                low = 0;
            }

            if (
                !Number.isSafeInteger(low) ||
                !Number.isSafeInteger(high) ||
                high <= low
            ) {
                throw new Error("Invalid randint range");
            }

            const shape = size === null
                ? []
                : Array.isArray(size) ? size : [size];

            return generateRandom(shape, () =>
                low + Math.floor(
                    numpyRandom() * (high - low)
                )
            );
        }
    }
});

numpyBridge.numpy_sort = numpyBridge.sort;

function reduceAxis(data, axis, operation) {
    const source = unwrap(data);
    const shape = shapeOf(source);

    if (axis && typeof axis === "object") {
        axis = axis.axis ?? null;
    }

    if (axis === null || axis === undefined) {
        return operation(flatten(source));
    }

    if (axis < 0) axis += shape.length;

    if (!Number.isInteger(axis) ||
        axis < 0 || axis >= shape.length) {
        throw new Error("Invalid axis");
    }

    const target = shape.filter(
        (_, i) => i !== axis
    );

    function get(indices) {
        let value = source;

        for (const index of indices) {
            value = value[index];
        }

        return value;
    }

    function build(level, indices) {
        if (level === target.length) {
            const values = [];

            for (let i = 0; i < shape[axis]; i++) {
                const full = [...indices];

                full.splice(axis, 0, i);

                values.push(get(full));
            }

            return operation(values);
        }

        return Array.from(
            { length: target[level] },
            (_, i) => build(level + 1, [...indices, i])
        );
    }

    const result = build(0, []);

    return target.length ? array(result) : result;
}

const axisOperations = {
    sum: values => values.reduce((a,b) => a+b, 0),

    mean: values =>
        values.reduce((a,b) => a+b, 0) / values.length,

    min: values => {
        if (!values.length) throw new Error("Empty array");

        return values.reduce((a,b) => Math.min(a,b));
    },

    max: values => {
        if (!values.length) throw new Error("Empty array");

        return values.reduce((a,b) => Math.max(a,b));
    },

    var: values => {
        const mean = axisOperations.mean(values);

        return values.reduce(
            (sum,x) => sum + (x-mean)**2, 0
        ) / values.length;
    },

    std: values => Math.sqrt(axisOperations.var(values))
};

for (const [name, operation] of Object.entries(axisOperations)) {
    numpyBridge[name] = (data, axis = null) =>
        reduceAxis(data, axis, operation);
}

function attachAxisMethods(result) {
    for (const name of Object.keys(axisOperations)) {
        result[name] = (axis = null) =>
            numpyBridge[name](result, axis);
    }

    return result;
}

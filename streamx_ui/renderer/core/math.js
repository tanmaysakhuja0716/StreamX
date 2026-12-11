let pythonValueError = null;

function fail(message) {
    throw pythonValueError
        ? pythonValueError(message)
        : new Error(message);
}

function integer(n) {
    if (!Number.isSafeInteger(n)) {
        fail("Expected a safe integer");
    }
    return n;
}

function gcd(a, b) {
    a = Math.abs(integer(a));
    b = Math.abs(integer(b));

    while (b !== 0) {
        [a, b] = [b, a % b];
    }

    return a;
}

export const mathBridge = {
    configurePythonTypes(ValueError) {
        pythonValueError = ValueError;
    },

    pi: Math.PI,
    e: Math.E,
    tau: Math.PI * 2,
    inf: Infinity,
    nan: NaN,

    sqrt: Math.sqrt,
    pow: Math.pow,
    fabs: Math.abs,
    floor: Math.floor,
    ceil: Math.ceil,
    trunc: Math.trunc,

    sin: Math.sin,
    cos: Math.cos,
    tan: Math.tan,
    asin: Math.asin,
    acos: Math.acos,
    atan: Math.atan,
    atan2: Math.atan2,

    sinh: Math.sinh,
    cosh: Math.cosh,
    tanh: Math.tanh,
    asinh: Math.asinh,
    acosh: Math.acosh,
    atanh: Math.atanh,

    exp: Math.exp,
    expm1: Math.expm1,
    log2: Math.log2,
    log10: Math.log10,
    log1p: Math.log1p,

    log(x, base = Math.E) {
        return Math.log(x) / Math.log(base);
    },

    degrees(x) {
        return x * 180 / Math.PI;
    },

    radians(x) {
        return x * Math.PI / 180;
    },

    hypot: Math.hypot,

    isfinite: Number.isFinite,
    isnan: Number.isNaN,

    isinf(x) {
        return x === Infinity || x === -Infinity;
    },

    copysign(x, y) {
        return y < 0 || Object.is(y, -0)
            ? -Math.abs(x)
            : Math.abs(x);
    },

    factorial(n) {
        integer(n);

        if (n < 0) fail("Negative factorial");
        if (n > 18) fail("Factorial exceeds safe integer range");

        let result = 1;

        for (let i = 2; i <= n; i++) {
            result *= i;
        }

        return result;
    },

    gcd(...values) {
        return values.reduce(gcd, 0);
    },

    lcm(...values) {
        return values.reduce((a, b) => {
            integer(b);
            if (!a || !b) return 0;
            return integer(Math.abs((a / gcd(a, b)) * b));
        }, 1);
    },

    fmod(x, y) {
        if (y === 0) fail("Math domain error");
        return x % y;
    },

    modf(x) {
        const whole = Math.trunc(x);
        return [x - whole, whole];
    },

    isqrt(n) {
        integer(n);
        if (n < 0) fail("Math domain error");
        return Math.floor(Math.sqrt(n));
    },

    isclose(a, b, ...args) {
        const options = args.at(-1) || {};
        const rel = options.rel_tol ?? 1e-9;
        const abs = options.abs_tol ?? 0;

        if (rel < 0 || abs < 0) {
            fail("Tolerances must be non-negative");
        }

        if (a === b) return true;
        if (!Number.isFinite(a) || !Number.isFinite(b)) {
            return false;
        }

        return Math.abs(a - b) <= Math.max(
            rel * Math.max(Math.abs(a), Math.abs(b)),
            abs
        );
    }
};

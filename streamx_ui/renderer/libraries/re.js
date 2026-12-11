const IGNORECASE = 2;
const MULTILINE = 8;
const DOTALL = 16;

function regex(pattern, flags = 0, global = false) {
    let options = global ? "g" : "";

    if (flags & IGNORECASE) options += "i";
    if (flags & MULTILINE) options += "m";
    if (flags & DOTALL) options += "s";

    const supported = IGNORECASE | MULTILINE | DOTALL;

    if (flags & ~supported) {
        throw new Error("Unsupported regex flags");
    }

    const source = String(pattern)
        .replace(/\(\?P<([^>]+)>/g, "(?<$1>")
        .replace(/\(\?P=([^)]+)\)/g, "\\k<$1>");

    return new RegExp(source, options + "du");
}

function wrapMatch(match) {
    if (!match) return null;

    function group(index = 0) {
        if (typeof index === "string") {
            if (!Object.hasOwn(match.groups ?? {}, index)) {
                throw new Error("Unknown group");
            }

            return match.groups[index] ?? null;
        }

        if (index < 0 || index >= match.length) {
            throw new Error("Invalid group index");
        }

        return match[index] ?? null;
    }

    function span(index = 0) {
        const range = typeof index === "string"
            ? match.indices.groups?.[index]
            : match.indices[index];

        return range ? [...range] : [-1, -1];
    }

    return {
        group(...indices) {
            if (!indices.length) return group();

            if (indices.length === 1) {
                return group(indices[0]);
            }

            return indices.map(group);
        },

        groups(defaultValue = null) {
            return match.slice(1)
                .map(value => value ?? defaultValue);
        },

        start(index = 0) {
            return span(index)[0];
        },

        end(index = 0) {
            return span(index)[1];
        },

        span,

        string: match.input,

        __bool__() {
            return true;
        },

        toString() {
            return match[0];
        }
    };
}

function search(pattern, text, flags = 0) {
    return wrapMatch(
        regex(pattern, flags).exec(String(text))
    );
}

function match(pattern, text, flags = 0) {
    const result = regex(pattern, flags).exec(String(text));

    return result?.index === 0
        ? wrapMatch(result)
        : null;
}

function fullmatch(pattern, text, flags = 0) {
    const result = regex(
        `(?:${pattern})(?![\\s\\S])`,
        flags
    ).exec(String(text));

    return result?.index === 0
        ? wrapMatch(result)
        : null;
}

function findall(pattern, text, flags = 0) {
    return Array.from(
        String(text).matchAll(regex(pattern, flags, true)),
        result => {
            if (result.length === 1) return result[0];
            if (result.length === 2) return result[1] ?? "";

            return result.slice(1)
                .map(value => value ?? "");
        }
    );
}

function finditer(pattern, text, flags = 0) {
    return Array.from(
        String(text).matchAll(regex(pattern, flags, true)),
        wrapMatch
    );
}

function options(value, name, fallback = 0) {
    return value && typeof value === "object"
        ? value[name] ?? fallback
        : value ?? fallback;
}

function subn(pattern, replacement, text, count = 0, flags = 0) {
    if (count && typeof count === "object") {
        flags = count.flags ?? flags;
        count = count.count ?? 0;
    }

    let replaced = 0;

    const source = String(text);
    const matches = source.matchAll(
        regex(pattern, flags, true)
    );

    let output = "";
    let position = 0;

    for (const result of matches) {
        if (count && replaced >= count) break;

        output += source.slice(position, result.index);

        if (typeof replacement === "function") {
            output += replacement(wrapMatch(result));
        } else {
            output += String(replacement).replace(
                /\\g<([^>]+)>|\\([1-9]\d*)|\\([\\nrt])/g,
                (token, named, numbered, escaped) => {
                    if (escaped) {
                        return {
                            "\\": "\\",
                            n: "\n",
                            r: "\r",
                            t: "\t"
                        }[escaped];
                    }

                    const key = named ?? numbered;

                    return /^\d+$/.test(key)
                        ? result[Number(key)] ?? ""
                        : result.groups?.[key] ?? "";
                }
            );
        }

        position = result.index + result[0].length;
        replaced++;
    }

    output += source.slice(position);

    return [output, replaced];
}

function sub(...args) {
    return subn(...args)[0];
}

function split(pattern, text, maxsplit = 0, flags = 0) {
    if (maxsplit && typeof maxsplit === "object") {
        flags = maxsplit.flags ?? flags;
        maxsplit = maxsplit.maxsplit ?? 0;
    }

    const source = String(text);
    const result = [];
    let position = 0;
    let count = 0;

    for (const m of source.matchAll(
        regex(pattern, flags, true)
    )) {
        if (maxsplit && count >= maxsplit) break;

        result.push(source.slice(position, m.index));

        for (const value of m.slice(1)) {
            result.push(value ?? null);
        }

        position = m.index + m[0].length;
        count++;
    }

    result.push(source.slice(position));

    return result;
}

function compile(pattern, flags = 0) {
    flags = options(flags, "flags");

    regex(pattern, flags);

    return {
        pattern,
        flags,

        search: text => search(pattern, text, flags),
        match: text => match(pattern, text, flags),
        fullmatch: text => fullmatch(pattern, text, flags),
        findall: text => findall(pattern, text, flags),
        finditer: text => finditer(pattern, text, flags),

        sub: (replacement, text, count = 0) =>
            sub(pattern, replacement, text, count, flags),

        subn: (replacement, text, count = 0) =>
            subn(pattern, replacement, text, count, flags),

        split: (text, maxsplit = 0) =>
            split(pattern, text, maxsplit, flags)
    };
}

export const reBridge = {
    IGNORECASE,
    I: IGNORECASE,

    MULTILINE,
    M: MULTILINE,

    DOTALL,
    S: DOTALL,

    compile,

    search: (p, t, f = 0) =>
        search(p, t, options(f, "flags")),

    match: (p, t, f = 0) =>
        match(p, t, options(f, "flags")),

    fullmatch: (p, t, f = 0) =>
        fullmatch(p, t, options(f, "flags")),

    findall: (p, t, f = 0) =>
        findall(p, t, options(f, "flags")),

    finditer: (p, t, f = 0) =>
        finditer(p, t, options(f, "flags")),

    sub,
    subn,
    split,
    regex_split: split,

    escape(text) {
        return String(text).replace(
            /[.*+?^${}()|[\]\\#\s&~-]/g,
            "\\$&"
        );
    }
};

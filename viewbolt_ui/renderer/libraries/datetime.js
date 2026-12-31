const DAY = 86400000;

function pad(value, size = 2) {
    return String(value).padStart(size, "0");
}

function unpack(args, names, defaults = {}) {
    const values = [...args];
    const last = values.at(-1);

    const kwargs = last &&
        typeof last === "object" &&
        !Array.isArray(last)
        ? values.pop()
        : {};

    const result = { ...defaults };

    values.forEach((value, index) => {
        if (index >= names.length) {
            throw new Error("Too many arguments");
        }

        result[names[index]] = value;
    });

    for (const name of names) {
        if (Object.hasOwn(kwargs, name)) {
            result[name] = kwargs[name];
        }
    }

    return result;
}

function makeDate(year, month, day, hour = 0,
                  minute = 0, second = 0, microsecond = 0) {

    if (![year, month, day, hour, minute,
          second, microsecond].every(Number.isInteger)) {
        throw new Error("Invalid datetime arguments");
    }

    if (
        year < 1 || year > 9999 ||
        month < 1 || month > 12 ||
        day < 1 || day > 31 ||
        hour < 0 || hour > 23 ||
        minute < 0 || minute > 59 ||
        second < 0 || second > 59 ||
        microsecond < 0 || microsecond > 999999
    ) {
        throw new Error("Datetime value out of range");
    }

    const d = new Date(0);

    d.setUTCFullYear(year, month - 1, day);
    d.setUTCHours(
        hour, minute, second,
        Math.floor(microsecond / 1000)
    );

    if (
        d.getUTCFullYear() !== year ||
        d.getUTCMonth() !== month - 1 ||
        d.getUTCDate() !== day
    ) {
        throw new Error("Invalid calendar date");
    }

    return d;
}

function localNow() {
    const d = new Date();

    return makeDate(
        d.getFullYear(),
        d.getMonth() + 1,
        d.getDate(),
        d.getHours(),
        d.getMinutes(),
        d.getSeconds(),
        d.getMilliseconds() * 1000
    );
}

function timedelta(...args) {
    const p = unpack(args, [
        "days", "seconds", "microseconds",
        "milliseconds", "minutes", "hours", "weeks"
    ]);

    const total =
        (p.days ?? 0) * DAY +
        (p.seconds ?? 0) * 1000 +
        (p.microseconds ?? 0) / 1000 +
        (p.milliseconds ?? 0) +
        (p.minutes ?? 0) * 60000 +
        (p.hours ?? 0) * 3600000 +
        (p.weeks ?? 0) * DAY * 7;

    if (!Number.isFinite(total)) {
        throw new Error("Invalid timedelta");
    }

    const days = Math.floor(total / DAY);
    const remainder = total - days * DAY;

    return {
        _kind: "timedelta",
        _milliseconds: total,

        days,
        seconds: Math.floor(remainder / 1000),
        microseconds: Math.round(
            (remainder % 1000) * 1000
        ),

        total_seconds() {
            return total / 1000;
        },

        __add__(other) {
            if (other._kind === "timedelta") {
                return timedelta({
                    milliseconds:
                        total + other._milliseconds,
                    __kwargtrans__: true
                });
            }

            return other.__add__(this);
        },

        __sub__(other) {
            return timedelta({
                milliseconds:
                    total - other._milliseconds,
                __kwargtrans__: true
            });
        },

        __str__() {
            return `${days} days, ${this.seconds} seconds`;
        },

        toString() {
            return this.__str__();
        }
    };
}

function wrap(d, kind = "datetime") {
    const year = d.getUTCFullYear();
    const month = d.getUTCMonth() + 1;
    const day = d.getUTCDate();

    const hour = d.getUTCHours();
    const minute = d.getUTCMinutes();
    const second = d.getUTCSeconds();
    const microsecond = d.getUTCMilliseconds() * 1000;

    const dateText =
        `${pad(year, 4)}-${pad(month)}-${pad(day)}`;

    const timeText =
        `${pad(hour)}:${pad(minute)}:${pad(second)}`;

    const weekdays = [
        "Sunday", "Monday", "Tuesday",
        "Wednesday", "Thursday", "Friday", "Saturday"
    ];

    const months = [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ];

    return {
        _kind: kind,
        _date: d,

        year, month, day,
        hour, minute, second, microsecond,

        isoformat(separator = "T") {
            if (kind === "date") return dateText;

            const fraction = microsecond
                ? "." + pad(microsecond, 6)
                : "";

            return dateText + separator + timeText + fraction;
        },

        strftime(format) {
            const tokens = {
                Y: pad(year, 4),
                y: pad(year % 100),
                m: pad(month),
                d: pad(day),
                H: pad(hour),
                M: pad(minute),
                S: pad(second),
                f: pad(microsecond, 6),
                A: weekdays[d.getUTCDay()],
                a: weekdays[d.getUTCDay()].slice(0, 3),
                B: months[month - 1],
                b: months[month - 1].slice(0, 3),
                p: hour < 12 ? "AM" : "PM",
                I: pad(hour % 12 || 12),
                w: String(d.getUTCDay()),
                "%": "%"
            };

            return format.replace(
                /%([A-Za-z%])/g,
                (match, token) => tokens[token] ?? match
            );
        },

        weekday() {
            return (d.getUTCDay() + 6) % 7;
        },

        isoweekday() {
            return this.weekday() + 1;
        },

        timestamp() {
            const local = new Date(0);

            local.setFullYear(year, month - 1, day);
            local.setHours(
                hour, minute, second,
                Math.floor(microsecond / 1000)
            );

            return local.getTime() / 1000;
        },

        date() {
            return wrap(
                makeDate(year, month, day),
                "date"
            );
        },

        __add__(other) {
            if (other._kind !== "timedelta") {
                throw new Error("Expected timedelta");
            }

            const offset = kind === "date"
                ? other.days * DAY
                : other._milliseconds;

            return wrap(
                new Date(d.getTime() + offset),
                kind
            );
        },

        __sub__(other) {
            if (other._kind === "timedelta") {
                const offset = kind === "date"
                    ? other.days * DAY
                    : other._milliseconds;

                return wrap(
                    new Date(d.getTime() - offset),
                    kind
                );
            }

            if (other._kind !== kind) {
                throw new Error("Incompatible date types");
            }

            return timedelta({
                milliseconds:
                    d.getTime() - other._date.getTime(),
                __kwargtrans__: true
            });
        },

        __eq__(other) {
            return other?._kind === kind &&
                d.getTime() === other._date.getTime();
        },

        __lt__(other) {
            return d.getTime() < other._date.getTime();
        },

        __le__(other) {
            return d.getTime() <= other._date.getTime();
        },

        __gt__(other) {
            return d.getTime() > other._date.getTime();
        },

        __ge__(other) {
            return d.getTime() >= other._date.getTime();
        },

        __str__() {
            return this.isoformat(" ");
        },

        toString() {
            return this.__str__();
        }
    };
}

function datetime(...args) {
    const p = unpack(args, [
        "year", "month", "day", "hour",
        "minute", "second", "microsecond"
    ]);

    return wrap(makeDate(
        p.year, p.month, p.day,
        p.hour, p.minute, p.second, p.microsecond
    ));
}

datetime.now = () => wrap(localNow());
datetime.today = datetime.now;

datetime.fromtimestamp = value => {
    const d = new Date(value * 1000);

    return datetime(
        d.getFullYear(),
        d.getMonth() + 1,
        d.getDate(),
        d.getHours(),
        d.getMinutes(),
        d.getSeconds(),
        d.getMilliseconds() * 1000
    );
};

datetime.fromisoformat = value => {
    const match = String(value).match(
        /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,6}))?)?)?$/
    );

    if (!match) throw new Error("Invalid ISO datetime");

    return datetime(
        Number(match[1]),
        Number(match[2]),
        Number(match[3]),
        Number(match[4] ?? 0),
        Number(match[5] ?? 0),
        Number(match[6] ?? 0),
        Number((match[7] ?? "").padEnd(6, "0"))
    );
};

datetime.strptime = (value, format) => {
    const fields = [];
    const patterns = {
        Y: "(\\d{4})",
        m: "(\\d{1,2})",
        d: "(\\d{1,2})",
        H: "(\\d{1,2})",
        M: "(\\d{1,2})",
        S: "(\\d{1,2})"
    };

    let pattern = "^";

    for (let i = 0; i < format.length; i++) {
        if (format[i] === "%") {
            const token = format[++i];

            if (token === "%") {
                pattern += "%";
                continue;
            }

            if (!patterns[token]) {
                throw new Error(
                    `Unsupported format: %${token}`
                );
            }

            fields.push(token);
            pattern += patterns[token];
        } else {
            pattern += format[i].replace(
                /[.*+?^${}()|[\]\\]/g, "\\$&"
            );
        }
    }

    const match = String(value).match(
        new RegExp(pattern + "$")
    );

    if (!match) throw new Error("Invalid datetime format");

    const p = {};

    fields.forEach((field, index) => {
        p[field] = Number(match[index + 1]);
    });

    return datetime(
        p.Y ?? 1900,
        p.m ?? 1,
        p.d ?? 1,
        p.H ?? 0,
        p.M ?? 0,
        p.S ?? 0
    );
};

function date(...args) {
    const p = unpack(args, ["year", "month", "day"]);

    return wrap(
        makeDate(p.year, p.month, p.day),
        "date"
    );
}

date.today = () => datetime.now().date();

date.fromisoformat = value => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        throw new Error("Invalid ISO date");
    }

    return datetime.fromisoformat(value).date();
};

export const datetimeBridge = {
    datetime,
    date,
    timedelta
};

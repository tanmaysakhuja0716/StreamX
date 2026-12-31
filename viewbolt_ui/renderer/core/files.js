import { createPythonError } from "./python_errors.js";
import { jsonBridge } from "./json.js";

function validate(file) {
    if (!(file instanceof Blob)) {
        throw createPythonError(
            "Expected an uploaded file from st.file_uploader(). " +
            "Browser apps cannot open arbitrary filesystem paths."
        );
    }
}

function openOptions(args) {
    const last = args.at(-1);
    const kw = last && Object.hasOwn(last, "__kwargtrans__") ? args.pop() : {};
    if (args.length > 2) throw createPythonError("open() supports file, mode and encoding= only");
    for (const key of Object.keys(kw)) {
        if (key === "__kwargtrans__" || key === "constructor") continue;
        const index = ["file", "mode", "encoding"].indexOf(key);
        if (index < 0 || index < args.length) {
            throw createPythonError("Unsupported or repeated open() argument " + key);
        }
    }
    const file = args.length ? args[0] : kw.file;
    const mode = args.length > 1 ? args[1] : kw.mode ?? "r";
    validate(file);
    if (!["r", "rt", "rb"].includes(mode)) {
        throw createPythonError("Uploaded files are read-only. Use st.download_button() to save changes.");
    }
    if (kw.encoding != null && (mode === "rb" ||
        !["utf8", "utf-8", "utf-8-sig"].includes(String(kw.encoding).toLowerCase()))) {
        throw createPythonError("Use UTF-8 text mode or omit encoding for binary mode");
    }
    return {file, mode, stripBOM: String(kw.encoding).toLowerCase() === "utf-8-sig"};
}

// The initial read is asynchronous. Subsequent reads use a private cursor.
// Text positions count Unicode code points. Binary positions count bytes.
async function openUpload(...args) {
    const {file, mode, stripBOM} = openOptions(args);
    const binary = mode === "rb";
    let data;
    try {
        const source = await file.arrayBuffer();
        data = binary ? new Uint8Array(source) :
            new TextDecoder("utf-8", {fatal: true, ignoreBOM: !stripBOM})
                .decode(source).replace(/\r\n?/g, "\n");
    } catch (error) {
        throw createPythonError("Cannot read uploaded file. " + error.message);
    }
    let pos = 0;
    let offset = 0;
    function check() {
        if (data === null) throw createPythonError("I/O operation on closed file");
    }
    function read(size = -1, line = false) {
        check();
        if (size == null) size = -1;
        if (!Number.isSafeInteger(size)) throw createPythonError("Expected an integer read size");
        const start = offset;
        if (binary) {
            offset = size < 0 ? data.length : Math.min(data.length, offset + size);
            if (line) {
                const end = data.subarray(start, offset).indexOf(10);
                if (end !== -1) offset = start + end + 1;
            }
            pos = offset;
            return Array.from(data.subarray(start, offset));
        }
        while (offset < data.length && size !== 0) {
            const ch = data.codePointAt(offset);
            offset += ch > 65535 ? 2 : 1;
            pos++;
            if (size > 0) size--;
            if (line && ch === 10) break;
        }
        return data.slice(start, offset);
    }
    function* lines() {
        check();
        while (offset < data.length) yield read(-1, true);
    }
    const handle = {
        name: file.name ?? "", py_name: file.name ?? "", mode,
        get closed() { return data === null; },
        read: size => read(size),
        readline: size => read(size, true),
        readlines: () => Array.from(lines()),
        [Symbol.iterator]: lines,
        // Transcrypt uses an indexed loop. Read exactly one line per item
        // so that breaking out of a loop keeps the unread tail available.
        [Symbol.for("viewbolt.file.lines")]() {
            let consumed = 0;
            return {
                __len__() {
                    check();
                    return consumed + (offset < data.length ? 1 : 0);
                },
                __getitem__() {
                    consumed++;
                    return read(-1, true);
                }
            };
        },
        tell() { check(); return pos; },
        seek(index, whence = 0) {
            check();
            if (whence !== 0 || !Number.isSafeInteger(index) || index < 0) {
                throw createPythonError("Only absolute non-negative seek positions are supported");
            }
            const previous = [pos, offset];
            pos = offset = 0;
            if (binary) pos = offset = Math.min(index, data.length);
            else read(index);
            if (pos !== index) {
                [pos, offset] = previous;
                throw createPythonError("Seek beyond uploaded file");
            }
            return pos;
        },
        close() { data = null; },
        __enter__() { check(); return handle; },
        __exit__() { handle.close(); return false; }
    };
    return handle;
}

export const fileBridge = {
    open: openUpload,
    async read_text(file) {
        validate(file);
        return await file.text();
    },

    async read_json(file) {
        validate(file);
        return jsonBridge.loads(await file.text());
    },

    async read_bytes(file) {
        validate(file);
        return Array.from(
            new Uint8Array(await file.arrayBuffer())
        );
    },

    metadata(file) {
        validate(file);

        return {
            name: file.name,
            size: file.size,
            type: file.type,
            last_modified: file.lastModified
        };
    },

    async read_csv(file) {
        validate(file);

        const text = await file.text();
        const rows = [];

        let row = [];
        let field = "";
        let quoted = false;

        for (let i = 0; i < text.length; i++) {
            const char = text[i];

            if (char === '"') {
                if (quoted && text[i + 1] === '"') {
                    field += '"';
                    i++;
                } else {
                    quoted = !quoted;
                }
            } else if (char === ',' && !quoted) {
                row.push(field);
                field = "";
            } else if (
                (char === '\n' || char === '\r') &&
                !quoted
            ) {
                row.push(field);
                rows.push(row);

                row = [];
                field = "";

                if (char === '\r' && text[i + 1] === '\n') {
                    i++;
                }
            } else {
                field += char;
            }
        }

        if (field.length || row.length) {
            row.push(field);
            rows.push(row);
        }

        return rows;
    }
};
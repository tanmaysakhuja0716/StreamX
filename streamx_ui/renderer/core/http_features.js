// Helpers shared by buffered and streaming HTTP responses.
import { datetimeBridge } from "../libraries/datetime.js";

export function duration(ms) {
    return datetimeBridge.timedelta({microseconds: Math.round(ms * 1000)});
}

export function charset(headers) {
    const match = (headers.get("content-type") || "").match(
        /(?:^|;)\s*charset\s*=\s*["']?([^;"'\s]+)/i
    );
    try {
        return new TextDecoder(match?.[1] || "utf-8").encoding;
    } catch {
        return "utf-8";
    }
}

// Split only outside quoted parameters and <URI references>.
function parts(text, separator) {
    let quoted = false, angle = false, start = 0;
    const out = [];
    for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (quoted && c === "\\") { i++; continue; }
        if (!angle && c === '"') quoted = !quoted;
        if (quoted) continue;
        if (c === "<") angle = true;
        if (c === ">") angle = false;
        if (!angle && c === separator) {
            out.push(text.slice(start, i).trim());
            start = i + 1;
        }
    }
    out.push(text.slice(start).trim());
    return out;
}

export function parseLinks(value) {
    const links = Object.create(null);
    if (!value) return links;
    const blocked = new Set(["__proto__", "constructor", "prototype"]);
    for (const item of parts(value, ",")) {
        const [target, ...params] = parts(item, ";");
        if (!target.startsWith("<") || !target.endsWith(">")) continue;
        const link = {url: target.slice(1,-1)};
        for (const param of params) {
            const index = param.indexOf("=");
            if (index < 1) continue;
            const name = param.slice(0,index).trim().toLowerCase();
            if (name === "url" || blocked.has(name) || name.startsWith("__")) continue;
            let v = param.slice(index+1).trim();
            if (v.startsWith('"') && v.endsWith('"')) {
                v = v.slice(1,-1).replace(/\\(.)/g, "$1");
            }
            link[name] = v;
        }
        for (const rel of link.rel ? link.rel.split(/\s+/) : [link.url]) {
            if (rel && !blocked.has(rel) && !rel.startsWith("__")) links[rel] = link;
        }
    }
    return links;
}

// StreamX's compiler uses advance/finish in a try/finally for HTTP loops.
function iteratorFor(generator, cleanup) {
    return {
        [Symbol.asyncIterator]() { return generator; },
        advance() { return generator.next(); },
        async finish() {
            try { await generator.return(); }
            finally { cleanup(); }
        }
    };
}

function options(args, lineMode) {
    const pos = [...args], last = pos.at(-1);
    const kw = last && typeof last === "object" &&
        Object.hasOwn(last, "__kwargtrans__") ? pos.pop() : {};
    const size = Object.hasOwn(kw, "chunk_size") ? kw.chunk_size :
        pos.length ? pos[0] : (lineMode ? 512 : 1024);
    const decode = kw.decode_unicode ?? pos[1] ?? false;
    const delimiter = kw.delimiter ?? pos[2] ?? null;
    return {size, decode, delimiter};
}

// Preserve byte content, including malformed UTF-8, when decode_unicode=False.
async function* lines(chunks, decode, delimiter) {
    const custom = delimiter != null;
    const sep = custom ? delimiter : (decode ? "\n" : new Uint8Array([10]));
    // Linear-time matching even for long binary records and split delimiters.
    const prefix = new Uint32Array(sep.length);
    for (let i=1, j=0; i<sep.length; i++) {
        while (j && sep[i] !== sep[j]) j = prefix[j-1];
        if (sep[i] === sep[j]) j++;
        prefix[i] = j;
    }
    let matched = 0, used = 0;
    let bytes = new Uint8Array(1024), text = "";
    for await (const chunk of chunks) {
        let start = 0;
        for (let i=0; i<chunk.length; i++) {
            if (!decode) {
                if (used === bytes.length) {
                    const expanded = new Uint8Array(used * 2);
                    expanded.set(bytes);
                    bytes = expanded;
                }
                bytes[used++] = chunk[i];
            }
            while (matched && chunk[i] !== sep[matched]) matched = prefix[matched-1];
            if (chunk[i] === sep[matched]) matched++;
            if (matched !== sep.length) continue;
            matched = 0;
            if (decode) {
                text += chunk.slice(start, i+1);
                start = i+1;
                text = text.slice(0,-sep.length);
                yield !custom && text.endsWith("\r") ? text.slice(0,-1) : text;
                text = "";
            } else {
                let end = used - sep.length;
                if (!custom && end && bytes[end-1] === 13) end--;
                yield bytes.slice(0,end);
                used = 0;
            }
        }
        if (decode) text += chunk.slice(start);
    }
    if (decode && text.length) yield text;
    if (!decode && used) yield bytes.slice(0,used);
}

export function readers(source, encoding, fail, cleanup = () => {}) {
    async function* read(args, lineMode) {
        const {size,decode,delimiter} = options(args, lineMode);
        try {
            if (size != null && (!Number.isSafeInteger(size) || size < 1)) {
                throw fail("RequestException", "chunk_size must be positive or None");
            }
            if (lineMode && delimiter != null && (!delimiter.length ||
                (decode ? typeof delimiter !== "string" : !(delimiter instanceof Uint8Array)))) {
                throw fail("RequestException", "Use a nonempty delimiter matching the stream type");
            }
            let decoder;
            if (decode) {
                try { decoder = new TextDecoder(encoding() || "utf-8"); }
                catch { throw fail("ContentDecodingError", "Unsupported response encoding"); }
            }
            async function* chunks() {
                for await (const bytes of source()) {
                    const width = size ?? Math.max(1,bytes.length);
                    for (let i=0; i<bytes.length; i+=width) {
                        const part = bytes.subarray(i,i+width);
                        const value = decoder ? decoder.decode(part,{stream:true}) : part.slice();
                        if (value.length) yield value;
                    }
                }
                const tail = decoder?.decode();
                if (tail) yield tail;
            }
            if (lineMode) yield* lines(chunks(),decode,delimiter);
            else yield* chunks();
        } finally { cleanup(); }
    }
    return {
        iter_content(...args) { return iteratorFor(read(args,false),cleanup); },
        iter_lines(...args) { return iteratorFor(read(args,true),cleanup); }
    };
}

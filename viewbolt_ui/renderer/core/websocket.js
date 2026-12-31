import { createPythonError } from "./python_errors.js";
import { validateNetworkURL } from "./security.js";
import { scheduleRerun } from "./scheduler.js";

// One browser transport per type/key. A run renews the leases it still uses.
const connections = new Map();
const encoder = new TextEncoder();
const sizeOf = data => typeof data === "string" ? encoder.encode(data).byteLength :
    data?.byteLength ?? data?.size ?? 0;
const fail = message => { throw createPythonError(message); };
const generation = () => globalThis.__viewbolt_generation;
const path = () => window.location.pathname;
const common = ["key", "auto_connect", "reconnect", "max_messages", "max_bytes"];

function settings(kind, options) {
    const sse = kind === "sse";
    const allowed = common.concat(sse ? ["events", "with_credentials"] :
        ["protocols", "max_send_buffer", "max_retries", "retry_ms", "max_retry_ms"]);
    for (const [k, value] of Object.entries(options)) {
        if (k === "constructor" && value === Object) continue;
        if (!allowed.includes(k)) fail("st." + kind + "(): unknown option " + k);
    }
    const cfg = {
        auto_connect: options.auto_connect ?? sse,
        reconnect: options.reconnect ?? sse,
        with_credentials: options.with_credentials ?? false,
        max_messages: options.max_messages ?? 1000,
        max_bytes: options.max_bytes ?? 10485760,
        max_send_buffer: options.max_send_buffer ?? 5242880,
        max_retries: options.max_retries ?? 8,
        retry_ms: options.retry_ms ?? 500,
        max_retry_ms: options.max_retry_ms ?? 15000
    };
    for (const [name, value] of Object.entries(cfg)) {
        if (["auto_connect", "reconnect", "with_credentials"].includes(name)) {
            if (typeof value !== "boolean") fail(name + " expects a boolean");
        } else if (!Number.isSafeInteger(value) || value < (name === "max_retries" ? 0 : 1)) {
            fail("Invalid real-time limit " + name);
        }
    }
    if (cfg.max_retry_ms > 2147483647 || cfg.retry_ms > cfg.max_retry_ms) {
        fail("Invalid WebSocket reconnect interval");
    }
    const names = (sse ? options.events : options.protocols) ?? [];
    if (!Array.isArray(names) || names.length > 64 || new Set(names).size !== names.length ||
        names.some(n => typeof n !== "string" || !n || /[\r\n\0]/.test(n) ||
            (sse && ["open", "error"].includes(n)))) {
        fail("Expected unique event or protocol names");
    }
    cfg.names = Array.from(names);
    return cfg;
}

export function createWebSocket(url, options = {}, rerun) {
    return channel("websocket", url, options, rerun);
}

export function createEventSource(url, options = {}, rerun) {
    return channel("sse", url, options, rerun);
}

function channel(kind, url, options, rerun) {
    const sse = kind === "sse";
    let parsed;
    try {
        parsed = validateNetworkURL(url, sse ? "http" : "websocket");
    } catch {
        fail(sse ? "Invalid or unsafe SSE URL" : "Invalid or unsafe WebSocket URL");
    }
    if (sse && typeof EventSource === "undefined") fail("EventSource unavailable in this browser");
    if (options.key != null && typeof options.key !== "string" && !Number.isSafeInteger(options.key)) {
        fail("Expected a text or integer connection key");
    }
    const cfg = settings(kind, options);
    const key = kind + ":" + String(options.key ?? parsed.href);
    const signature = JSON.stringify([parsed.href, cfg, path()]);
    const cached = connections.get(key);
    if (cached?.signature === signature) {
        cached.generation = generation();
        cached.handle.rerun = rerun;
        return cached.handle;
    }
    cached?.handle.dispose();

    let transport = null, retryTimer = null, stableTimer = null;
    let disposed = false, attempts = 0, reconnects = 0;
    let status = "disconnected", lastError = null, closeCode = null;
    let bufferedBytes = 0, dropped = 0, received = 0;
    const queue = [];
    const entry = {kind, signature, route: path(), generation: generation()};
    const notify = () => {
        if (disposed || entry.generation !== generation() || entry.route !== path()) return;
        const cb = entry.handle.rerun;
        if (cb?.viewboltRealtime) cb();
        else if (typeof cb === "function") scheduleRerun(cb, 150);
    };
    const shift = () => {
        const first = queue.shift();
        if (!first) return null;
        bufferedBytes -= first.bytes;
        return first.data;
    };
    function receive(event) {
        const bytes = sizeOf(event.data);
        received++;
        if (bytes > cfg.max_bytes) {
            dropped++;
        } else {
            while (queue.length && (queue.length >= cfg.max_messages ||
                    bufferedBytes + bytes > cfg.max_bytes)) {
                shift();
                dropped++;
            }
            queue.push({data: event.data, bytes, type: event.type, id: event.lastEventId || ""});
            bufferedBytes += bytes;
        }
        notify();
    }
    function stop() {
        clearTimeout(stableTimer);
        clearTimeout(retryTimer);
        stableTimer = retryTimer = null;
        const old = transport;
        transport = null;
        if (!old) return;
        old.onopen = old.onmessage = old.onerror = old.onclose = null;
        if (sse || old.readyState < 2) old.close();
    }
    function retry(code) {
        if (!cfg.reconnect || disposed || attempts >= cfg.max_retries ||
            [1000, 1002, 1003, 1007, 1008, 1009, 1010, 4001, 4003, 4401, 4403].includes(code)) {
            status = "disconnected";
            return;
        }
        const delay = Math.min(cfg.max_retry_ms, cfg.retry_ms * 2 ** Math.min(attempts, 24));
        attempts++;
        status = "reconnecting";
        retryTimer = setTimeout(() => {
            retryTimer = null;
            if (disposed || entry.route !== path()) return;
            reconnects++;
            start();
        }, delay * (0.8 + Math.random() * 0.2));
    }
    function start(initial = false) {
        if (disposed) fail("Connection has been disposed");
        if (transport) return false;
        clearTimeout(retryTimer);
        retryTimer = null;
        status = "connecting";
        lastError = null;
        closeCode = null;
        let current;
        try {
            current = sse ? new EventSource(parsed.href, {withCredentials: cfg.with_credentials}) :
                (cfg.names.length ? new WebSocket(parsed.href, cfg.names) : new WebSocket(parsed.href));
        } catch {
            status = "error";
            lastError = "Could not open " + kind + " connection";
            if (!initial) notify();
            return false;
        }
        transport = current;
        const valid = () => !disposed && transport === current;
        current.onopen = () => {
            if (!valid()) return;
            status = "connected";
            lastError = null;
            if (!sse) {
                stableTimer = setTimeout(() => { if (valid()) attempts = 0; }, 10000);
            }
            notify();
        };
        const message = event => { if (valid()) receive(event); };
        current.onmessage = message;
        if (sse) {
            for (const name of cfg.names) {
                if (name !== "message") current.addEventListener(name, message);
            }
        } else {
            current.binaryType = "arraybuffer";
            current.onclose = event => {
                if (!valid()) return;
                clearTimeout(stableTimer);
                transport = null;
                closeCode = event.code;
                if (event.code !== 1000) lastError = "WebSocket closed (" + event.code + ")";
                retry(event.code);
                notify();
            };
        }
        current.onerror = () => {
            if (!valid()) return;
            lastError = sse ? "SSE connection error" : "WebSocket connection error";
            status = "error";
            // Keep the native EventSource alive for retry and Last-Event-ID.
            if (sse) {
                if (cfg.reconnect && current.readyState === EventSource.CONNECTING) {
                    status = "reconnecting";
                    reconnects++;
                } else stop();
            }
            notify();
        };
        if (!initial) notify();
        return true;
    }
    const handle = {
        url: parsed.href, rerun,
        get status() { return status; },
        get connected() { return status === "connected"; },
        get received() { return received; },
        get reconnects() { return reconnects; },
        get dropped() { return dropped; },
        get latest() { return queue.at(-1)?.data ?? null; },
        json_value(key, fallback = null) {
            const item = queue.at(-1);
            if (!item || typeof item.data !== "string" || typeof key !== "string") return fallback;
            if (!Object.hasOwn(item, "json")) {
                try { item.json = JSON.parse(item.data); }
                catch { item.json = null; }
            }
            const value = item.json;
            if (!value || typeof value !== "object" || !Object.hasOwn(value, key)) return fallback;
            const field = value[key];
            return field === null || typeof field !== "object" ? field : fallback;
        },
        get event_name() { return queue.at(-1)?.type ?? ""; },
        get last_event_id() { return queue.at(-1)?.id ?? ""; },
        get last_error() { return lastError; },
        get close_code() { return closeCode; },
        get transcript() {
            return queue.map(m => typeof m.data === "string" ? m.data : "[binary]").join("\n");
        },
        get_status: () => status,
        get_error: () => lastError,
        is_connected: () => status === "connected",
        connect() {
            if (transport) return false;
            attempts = 0;
            return start();
        },
        reconnect() {
            stop();
            attempts = 0;
            return start();
        },
        close() {
            if (disposed || status === "disconnected") return;
            stop();
            status = "disconnected";
            notify();
        },
        dispose() {
            if (disposed) return;
            disposed = true;
            stop();
            queue.length = bufferedBytes = 0;
            status = "disconnected";
            if (connections.get(key) === entry) connections.delete(key);
        },
        receive: shift,
        get_messages: () => queue.map(m => m.data),
        clear_messages() {
            if (!queue.length) return;
            queue.length = bufferedBytes = 0;
            notify();
        },
        get_buffer_stats() {
            return {messages: queue.length, bytes: bufferedBytes, dropped,
                outgoing_bytes: transport?.bufferedAmount ?? 0};
        }
    };
    if (!sse) {
        handle.send = data => {
            if (transport?.readyState !== WebSocket.OPEN) fail("WebSocket is not connected");
            const payload = typeof data === "string" || data instanceof Blob ||
                data instanceof ArrayBuffer || ArrayBuffer.isView(data) ? data : JSON.stringify(data);
            if (payload === undefined) fail("Invalid WebSocket payload");
            if (transport.bufferedAmount + sizeOf(payload) > cfg.max_send_buffer) {
                fail("WebSocket send buffer limit exceeded");
            }
            transport.send(payload);
            return true;
        };
    }
    entry.handle = handle;
    connections.set(key, entry);
    if (cfg.auto_connect) start(true);
    return handle;
}

export function sweepRealtime(routeOnly = false) {
    for (const entry of connections.values()) {
        if (entry.route !== path() || (!routeOnly && entry.generation !== generation())) {
            entry.handle.dispose();
        }
    }
}

export function getRealtimeStats(kind) {
    return Array.from(connections.values()).filter(e => !kind || e.kind === kind)
        .map(({kind, handle: h}, index) => ({
            key: "connection-" + index, kind, url: new URL(h.url).origin,
            status: h.status, received: h.received, reconnects: h.reconnects,
            ...h.get_buffer_stats()
        }));
}

export function getWebSocketStats() { return getRealtimeStats("websocket"); }

window.addEventListener("pagehide", () => {
    for (const entry of connections.values()) entry.handle.dispose();
});

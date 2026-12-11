import { createPythonError } from "./python_errors.js";
import { validateNetworkURL } from "./security.js";
import { scheduleRerun } from './scheduler.js';

const connections = new Map();

export function createWebSocket(url, options, rerun) {
    let parsed;

    try {
        parsed = validateNetworkURL(url, "websocket");
    } catch {
        throw createPythonError("Invalid or unsafe WebSocket URL");
    }

    const key = String(options.key ?? parsed.href);

    let connection = connections.get(key);

    if (connection && connection.url !== parsed.href) {
        connection.dispose();
        connections.delete(key);
        connection = null;
    }

    if (connection) {
        connection.rerun = rerun;
        return connection;
    }

    let ws = null;
    let status = 'disconnected';
    let lastError = null;

    const messages = [];

    const maxMessages = options.max_messages ?? 1000;
    const maxBytes = options.max_bytes ?? 10 * 1024 * 1024;
    const maxSendBuffer =
        options.max_send_buffer ?? 5 * 1024 * 1024;

    for (const value of [
        maxMessages,
        maxBytes,
        maxSendBuffer
    ]) {
        if (!Number.isSafeInteger(value) || value <= 0) {
            throw createPythonError("Invalid WebSocket buffer limit");
        }
    }

    let bufferedBytes = 0;
    let droppedMessages = 0;
    let disposed = false;

    function messageSize(data) {
        if (typeof data === "string") {
            return new TextEncoder().encode(data).byteLength;
        }

        return data?.byteLength ?? data?.size ?? 0;
    }

    function removeFirst() {
        if (!messages.length) return null;

        const message = messages.shift();

        bufferedBytes -= messageSize(message);

        return message;
    }

    function notify() {
        if (!disposed) {
            scheduleRerun(connection.rerun, 150);
        }
    }

    connection = {
        url: parsed.href,
        rerun,

        connect() {
            if (disposed) {
                throw createPythonError("WebSocket has been disposed");
            }

            if (
                ws &&
                ws.readyState !== WebSocket.CLOSED
            ) {
                return false;
            }

            status = 'connecting';
            lastError = null;

            try {
                ws = new WebSocket(parsed.href);
                ws.binaryType = "arraybuffer";
            } catch (error) {
                status = 'error';
                lastError = error.message;
                notify();
                return false;
            }

            const current = ws;

            current.onopen = () => {
                if (ws !== current) return;

                status = 'connected';
                notify();
            };

            current.onmessage = event => {
                if (ws !== current) return;

                const size = messageSize(event.data);

                if (size > maxBytes) {
                    droppedMessages++;
                    notify();
                    return;
                }

                while (
                    messages.length &&
                    (
                        messages.length >= maxMessages ||
                        bufferedBytes + size > maxBytes
                    )
                ) {
                    removeFirst();
                    droppedMessages++;
                }

                messages.push(event.data);
                bufferedBytes += size;

                notify();
            };

            current.onerror = () => {
                if (ws !== current) return;

                status = 'error';
                lastError = 'WebSocket connection error';

                notify();
            };

            current.onclose = () => {
                if (ws !== current) return;

                status = 'disconnected';
                notify();
            };

            return true;
        },

        send(data) {
            if (
                !ws ||
                ws.readyState !== WebSocket.OPEN
            ) {
                throw createPythonError(
                    'WebSocket is not connected'
                );
            }

            const payload =
                typeof data === "string" ||
                data instanceof Blob ||
                data instanceof ArrayBuffer ||
                ArrayBuffer.isView(data)
                    ? data
                    : JSON.stringify(data);

            if (
                ws.bufferedAmount + messageSize(payload)
                > maxSendBuffer
            ) {
                throw createPythonError(
                    "WebSocket send buffer limit exceeded"
                );
            }

            ws.send(payload);

            return true;
        },

        receive() {
            return removeFirst();
        },

        get_messages() {
            return [...messages];
        },

        clear_messages() {
            messages.length = 0;
            bufferedBytes = 0;
        },

        get_buffer_stats() {
            return {
                messages: messages.length,
                bytes: bufferedBytes,
                dropped: droppedMessages,
                outgoing_bytes: ws?.bufferedAmount ?? 0
            };
        },

        dispose() {
            if (disposed) return;

            disposed = true;

            const current = ws;
            ws = null;

            if (current) {
                current.onopen = null;
                current.onmessage = null;
                current.onerror = null;
                current.onclose = null;

                if (
                    current.readyState === WebSocket.OPEN ||
                    current.readyState === WebSocket.CONNECTING
                ) {
                    current.close();
                }
            }

            messages.length = 0;
            bufferedBytes = 0;
            status = "disconnected";

            if (connections.get(key) === connection) {
                connections.delete(key);
            }
        },

        is_connected() {
            return ws?.readyState === WebSocket.OPEN;
        },

        get_status() {
            return status;
        },

        get_error() {
            return lastError;
        },

        close() {
            if (
                ws &&
                (
                    ws.readyState === WebSocket.OPEN ||
                    ws.readyState === WebSocket.CONNECTING
                )
            ) {
                status = 'disconnecting';
                ws.close();
            }
        }
    };

    connections.set(key, connection);

    return connection;
}

export function getWebSocketStats() {
    return [...connections.entries()].map(
        ([key, connection], index) => ({
            key: "connection-" + index,
            url: new URL(connection.url).origin,
            status: connection.get_status(),
            ...connection.get_buffer_stats()
        })
    );
}

window.addEventListener('pagehide', () => {
    for (const connection of connections.values()) {
        connection.dispose();
    }

    connections.clear();
});

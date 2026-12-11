export function createStreamingResponse(response, lifecycle) {

    const reader = response.body?.getReader();

    let closed = false;
    let consumed = false;

    function finish(reason = "completed") {

        if (closed) return;

        closed = true;

        lifecycle.signal.removeEventListener("abort", onAbort);

        lifecycle.finish(reason);
    }

    function releaseReader() {
        try {
            reader?.releaseLock();
        } catch {}
    }

    function cancelReader() {
        if (!reader) return;

        try {
            reader.cancel()
                .catch(() => {})
                .finally(releaseReader);
        } catch {
            releaseReader();
        }
    }

    function onAbort() {
        finish(lifecycle.reason() || "cancelled");
        cancelReader();
    }

    lifecycle.signal.addEventListener("abort", onAbort, {
        once: true
    });

    function close() {

        if (closed) return;

        finish("cancelled");

        lifecycle.abort();

        cancelReader();
    }

    async function* chunks(
        chunk_size = 1024,
        decode_unicode = false
    ) {

        if (consumed) {
            throw lifecycle.error(
                "RequestException",
                "Response stream already consumed"
            );
        }

        consumed = true;

        if (chunk_size != null &&
            (!Number.isInteger(chunk_size) || chunk_size <= 0)) {

            close();

            throw lifecycle.error(
                "RequestException",
                "Invalid chunk size"
            );
        }

        const decoder = decode_unicode
            ? new TextDecoder("utf-8")
            : null;

        try {

            if (lifecycle.signal.aborted) {
                throw new Error("Stream aborted");
            }

            if (closed) return;

            if (reader) {

                while (true) {

                    const { done, value } = await reader.read();

                    if (lifecycle.signal.aborted) {
                        throw new Error("Stream aborted");
                    }

                    if (done) break;

                    const size = chunk_size ?? value.length;

                    for (let offset = 0;
                         offset < value.length;
                         offset += size) {

                        if (lifecycle.signal.aborted) {
                            throw new Error("Stream aborted");
                        }

                        const part = value.slice(
                            offset,
                            offset + size
                        );

                        const output = decoder
                            ? decoder.decode(part, { stream: true })
                            : part;

                        if (output.length) yield output;
                    }
                }
            }

            if (decoder) {
                const remaining = decoder.decode();

                if (remaining) yield remaining;
            }

            finish("completed");

        } catch (error) {

            const reason = lifecycle.reason();

            if (reason === "lifecycle") {

                finish("lifecycle");

                throw Object.assign(
                    new Error("Obsolete HTTP stream"),
                    { streamxControl: "stop" }
                );
            }

            if (reason === "session_closed") {
                finish("cancelled");

                throw lifecycle.error(
                    "RequestException",
                    "HTTP session was closed"
                );
            }

            if (reason === "timeout") {

                finish("timeout");

                throw lifecycle.error(
                    "Timeout",
                    "HTTP stream timed out"
                );
            }

            finish("failed");
            cancelReader();

            throw lifecycle.error(
                "ConnectionError",
                error.message || "HTTP stream failed"
            );

        } finally {

            if (!closed) close();

            try {
                reader?.releaseLock();
            } catch {}
        }
    }

    async function* lines(
        chunk_size = 1024,
        decode_unicode = false
    ) {

        let pending = "";

        for await (const chunk of chunks(chunk_size, true)) {

            pending += chunk;

            let index;

            while ((index = pending.indexOf("\n")) !== -1) {

                let line = pending.slice(0, index);

                pending = pending.slice(index + 1);

                if (line.endsWith("\r")) {
                    line = line.slice(0, -1);
                }

                yield decode_unicode
                    ? line
                    : new TextEncoder().encode(line);
            }
        }

        if (pending.length) {

            yield decode_unicode
                ? pending
                : new TextEncoder().encode(pending);
        }
    }


    function wrapIterator(iterator) {

        return {
            [Symbol.asyncIterator]() {
                return iterator;
            },

            advance() {
                return iterator.next();
            },

            async finish() {
                try {
                    await iterator.return();
                } finally {
                    if (!closed) close();
                }
            }
        };
    }

    function normalize(args, defaultSize) {

        const positional = [...args];

        let kwargs = {};

        const last = positional.at(-1);

        if (last && typeof last === "object" &&
            "__kwargtrans__" in last) {

            kwargs = positional.pop();
        }

        return [
            Object.hasOwn(kwargs, "chunk_size")
                ? kwargs.chunk_size
                : positional.length
                    ? positional[0]
                    : defaultSize,

            kwargs.decode_unicode ??
                positional[1] ??
                false
        ];
    }

    function unavailable() {

        throw lifecycle.error(
            "RequestException",
            "Consume streaming responses using iter_content or iter_lines"
        );
    }

    return {

        status_code: response.status,
        ok: response.ok,
        url: response.url,
        reason: response.statusText,

        headers: Object.fromEntries(
            response.headers.entries()
        ),

        iter_content(...args) {
            return wrapIterator(chunks(...normalize(args, 1024)));
        },

        iter_lines(...args) {
            return wrapIterator(lines(...normalize(args, 1024)));
        },

        close,

        get text() {
            return unavailable();
        },

        get content() {
            return unavailable();
        },

        json: unavailable,

        raise_for_status() {

            if (!response.ok) {

                const error = lifecycle.error(
                    "HTTPError",
                    `HTTP ${response.status}: ${response.statusText}`
                );

                error.response = this;

                throw error;
            }
        }
    };
}

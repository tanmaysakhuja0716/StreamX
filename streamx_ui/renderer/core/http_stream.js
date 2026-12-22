import { charset, readers } from "./http_features.js";
import {
    responseHeaders,
    responseOK,
    isRedirect,
    isPermanentRedirect,
    raiseHTTPStatus
} from "./http_response.js";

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

    async function* source() {
        if (consumed) {
            throw lifecycle.error("StreamConsumedError", "Response stream already consumed");
        }
        consumed = true;
        let size = 0;
        let tooLarge = false;
        try {
            while (reader && !closed) {
                const {done, value} = await lifecycle.readChunk(reader);
                if (lifecycle.signal.aborted) throw new Error("HTTP stream aborted");
                if (done) break;
                size += value.byteLength;
                if (lifecycle.maxResponseBytes != null && size > lifecycle.maxResponseBytes) {
                    tooLarge = true;
                    throw lifecycle.error("ResponseTooLarge", "Maximum response size exceeded");
                }
                yield value;
            }
            if (lifecycle.signal.aborted) throw new Error("HTTP stream aborted");
            finish();
        } catch (error) {
            const reason = lifecycle.reason();
            if (reason === "lifecycle") {
                throw Object.assign(new Error("Obsolete HTTP stream"), {streamxControl:"stop"});
            }
            if (reason === "session_closed") {
                throw lifecycle.error("RequestException", "HTTP session was closed");
            }
            if (reason === "timeout") {
                throw lifecycle.error("ReadTimeout", "HTTP stream timed out");
            }
            if (!closed) {
                finish("failed");
                cancelReader();
            }
            if (tooLarge) throw error;
            throw lifecycle.error("ChunkedEncodingError", "The response stream was interrupted");
        } finally {
            if (!closed) close();
            else releaseReader();
        }
    }

    function unavailable() {

        throw lifecycle.error(
            "RequestException",
            "Consume streaming responses using iter_content or iter_lines"
        );
    }

    const result = {
        ...lifecycle.metadata,
        elapsed_ms: lifecycle.elapsed,
        encoding: charset(response.headers),
        status_code: response.status,
        ok: responseOK(response),
        redirected: response.redirected,
        is_redirect: isRedirect(response),
        is_permanent_redirect: isPermanentRedirect(response),
        opaque_redirect: response.type === "opaqueredirect",

        get_header(name, fallback = null) {
            return response.headers.get(String(name)) ?? fallback;
        },
        url: response.url,
        reason: response.statusText,

        headers: responseHeaders(response.headers),

        close,

        get text() {
            return unavailable();
        },

        get content() {
            return unavailable();
        },

        json: unavailable,

        raise_for_status() {
                return raiseHTTPStatus(response, this, lifecycle.error);
            }
    };
    return Object.assign(result, readers(source, () => result.encoding, lifecycle.error, close));
}

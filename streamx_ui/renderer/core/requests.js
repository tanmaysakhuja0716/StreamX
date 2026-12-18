import { duration, parseLinks, readers } from "./http_features.js";
import {
    responseHeaders,
    responseOK,
    isRedirect,
    isPermanentRedirect,
    raiseHTTPStatus
} from "./http_response.js";

import { validateNetworkURL } from "./security.js";
import { createStreamingResponse } from "./http_stream.js";

export function createRequests() {

    const exceptions = {};
    const activeRequests = new Map();

    function cancelSessionRequests(owner) {
        for (const [controller, record] of activeRequests) {
            if (
                record.owner === owner &&
                !controller.signal.aborted
            ) {
                record.reason = "session_closed";
                controller.abort();
            }
        }
    }

    const requestStats = {
        started: 0,
        completed: 0,
        cancelled: 0,
        timed_out: 0,
        failed: 0,
        peak_active: 0
    };

    function cancelObsoleteRequests(generation) {
        for (const [controller, record] of activeRequests) {
            if (record.generation !== generation &&
                !controller.signal.aborted) {
                record.reason = "lifecycle";
                controller.abort();
            }
        }
    }

    function getRequestStats() {
        return {
            ...requestStats,
            active: activeRequests.size
        };
    }

    let pythonDict = null;

    function configurePythonTypes(dictFactory) {
        pythonDict = dictFactory;
    }

    function convertJSON(value) {

        if (Array.isArray(value)) {
            return value.map(convertJSON);
        }

        if (value !== null && typeof value === "object") {

            const result = Object.fromEntries(
                Object.entries(value).map(
                    ([key, item]) => [key, convertJSON(item)]
                )
            );

            return pythonDict
                ? pythonDict(result)
                : result;
        }

        return value;
    }

    function configureExceptions(PythonException, createClass) {

        exceptions.RequestException = createClass(
            "RequestException",
            [PythonException],
            { __module__: "requests.exceptions" }
        );

        const base = exceptions.RequestException;
        const define = (name, parents = [base]) => {
            exceptions[name] = createClass(name, parents, {
                __module__: "requests.exceptions"
            });
        };
        for (const name of [
            "Timeout", "ConnectionError", "HTTPError", "InvalidJSONError",
            "InvalidURL", "InvalidHeader", "InvalidSchema", "MissingSchema",
            "URLRequired", "TooManyRedirects", "StreamConsumedError",
            "ChunkedEncodingError", "ContentDecodingError", "RetryError",
            "UnrewindableBodyError", "ResponseTooLarge"
        ]) define(name);
        define("JSONDecodeError", [exceptions.InvalidJSONError]);
        define("ReadTimeout", [exceptions.Timeout]);
        define("ConnectTimeout", [exceptions.ConnectionError, exceptions.Timeout]);
        for (const name of ["ProxyError", "SSLError"]) define(name, [exceptions.ConnectionError]);
        define("InvalidProxyURL", [exceptions.InvalidURL]);
        Object.assign(api, exceptions);
    }

    function makeError(type, message) {

        const ExceptionClass = exceptions[type];

        if (!ExceptionClass) {
            return new Error(message);
        }

        const error = ExceptionClass(message);

        error.message = message;
        Object.defineProperty(error, "request", {value: null,
            writable: true, configurable: true, enumerable: false});
        error.response = null;

        return error;
    }


    function mappingEntries(value) {
        if (value == null) return [];

        if (Array.isArray(value)) {
            if (!value.every(item =>
                Array.isArray(item) && item.length === 2
            )) {
                throw makeError(
                    "RequestException",
                    "Expected key-value pairs"
                );
            }

            return value;
        }

        if (typeof value !== "object") {
            throw makeError(
                "RequestException",
                "Expected a mapping or key-value pairs"
            );
        }

        return Object.entries(value).filter(
            ([key, item]) =>
                key !== "__kwargtrans__" &&
                typeof item !== "function"
        );
    }

    function parameterValue(value) {
        if (value === true) return "True";
        if (value === false) return "False";
        return String(value);
    }

    function appendParameters(target, mapping) {
        for (const [key, value] of mappingEntries(mapping)) {
            if (value == null) continue;

            const values = Array.isArray(value)
                ? value
                : [value];

            for (const item of values) {
                if (item != null) {
                    target.append(
                        String(key),
                        parameterValue(item)
                    );
                }
            }
        }
    }

    function basicAuth(username, password) {
        const bytes = new TextEncoder().encode(
            String(username) + ":" + String(password)
        );

        let binary = "";

        for (const byte of bytes) {
            binary += String.fromCharCode(byte);
        }

        return "Basic " + btoa(binary);
    }

    function buildFetchConfig(method, url, options = {}) {

        method = String(method).toUpperCase();

        if (!/^[A-Z]+$/.test(method) ||
            ["CONNECT", "TRACE", "TRACK"].includes(method)) {
            throw makeError(
                "RequestException",
                "Unsupported HTTP method"
            );
        }

        if (
            options.allow_redirects !== undefined &&
            typeof options.allow_redirects !== "boolean"
        ) {
            throw makeError(
                "RequestException",
                "allow_redirects must be a boolean"
            );
        }

        if (url == null || url === "") throw makeError("URLRequired", "A URL is required");
        if (typeof url === "string" && /^[a-z][a-z0-9+.-]*:/i.test(url.trim()) &&
            !/^https?:/i.test(url.trim())) {
            throw makeError("InvalidSchema", "StreamX HTTP requires an HTTP or HTTPS URL");
        }
        for (const name of ["proxies", "cert", "cookies", "verify"]) {
            if (options[name] != null && !(name === "verify" && options[name] === true)) {
                throw makeError("RequestException", "Browser transport cannot apply " + name);
            }
        }
        const headers = new Headers();

        for (const [key, value] of Object.entries(options.headers || {})) {
            if (typeof value === "function") continue;
            if (key === "__kwargtrans__") continue;
            if (value == null) continue;

            try {
                if (/[\r\n]/.test(String(value))) throw new Error("Bad header");
                headers.set(key, String(value));
            } catch {
                throw makeError(
                    "InvalidHeader",
                    "Invalid HTTP request header"
                );
            }
        }
        let target;

        try {
            target = validateNetworkURL(url, "http");

        } catch {
            throw makeError(
                "InvalidURL",
                "Invalid or unsafe HTTP URL"
            );
        }

        if (typeof options.params === "string") {
            appendParameters(
                target.searchParams,
                [...new URLSearchParams(options.params)]
            );
        } else {
            appendParameters(
                target.searchParams,
                options.params
            );
        }

        const controller = new AbortController();

        const config = {
            method,
            headers,
            signal: controller.signal,
            credentials: options.credentials ?? "same-origin",
            redirect: (
                options.allow_redirects ??
                (method !== "HEAD")
            ) ? "follow" : "manual" 
        };

        if (!["omit", "same-origin", "include"].includes(config.credentials)) {
            throw makeError(
                "RequestException",
                "Invalid credentials mode"
            );
        }

        if (options.bearer_token != null) {
            if (typeof options.bearer_token !== "string" ||
                !options.bearer_token.trim() ||
                /[\r\n]/.test(options.bearer_token)) {
                throw makeError(
                    "RequestException",
                    "Invalid bearer token"
                );
            }

            if (options.auth) {
                throw makeError(
                    "RequestException",
                    "Cannot combine Basic and Bearer authentication"
                );
            }

            headers.set(
                "Authorization",
                "Bearer " + options.bearer_token
            );
        }

        if (options.auth) {
            if (!Array.isArray(options.auth) ||
                options.auth.length !== 2) {
                throw makeError(
                    "RequestException",
                    "auth must contain username and password"
                );
            }

            const [username, password] = options.auth;

            headers.set(
                "Authorization",
                basicAuth(username, password)
            );
        }

        if (method !== "GET" && method !== "HEAD") {

            if (options.files != null) {

                const form = new FormData();

                function entries(value) {
                    return Array.isArray(value)
                        ? value
                        : Object.entries(value || {});
                }

                for (const [key, value] of entries(options.data)) {
                    if (key.startsWith("__")) continue;
                    if (typeof value === "function") continue;
                    if (value == null) continue;

                    for (const item of Array.isArray(value) ? value : [value]) {
                        form.append(key, String(item));
                    }
                }

                for (const [key, value] of entries(options.files)) {
                    if (key.startsWith("__")) continue;
                    if (typeof value === "function") continue;
                    if (value == null) continue;

                    if (value instanceof Blob) {
                        form.append(
                            key,
                            value,
                            value.name || "upload"
                        );

                    } else if (
                        Array.isArray(value) &&
                        typeof value[0] === "string"
                    ) {
                        const [filename, content, mime] = value;

                        const payload = Array.isArray(content)
                            ? Uint8Array.from(content)
                            : content;

                        const blob = new Blob(
                            [payload],
                            {
                                type: mime ||
                                    content?.type ||
                                    "application/octet-stream"
                            }
                        );

                        form.append(key, blob, filename);

                    } else if (
                        Array.isArray(value) &&
                        value.every(file => file instanceof Blob)
                    ) {
                        for (const file of value) {
                            form.append(
                                key,
                                file,
                                file.name || "upload"
                            );
                        }

                    } else {
                        throw makeError(
                            "RequestException",
                            "Invalid multipart file: " + key
                        );
                    }
                }

                headers.delete("Content-Type");
                config.body = form;

            } else if (options.json !== undefined) {

                if (!headers.has("Content-Type")) {
                    headers.set(
                        "Content-Type",
                        "application/json"
                    );
                }
                try {
                    config.body = JSON.stringify(options.json, (key, value) => {
                        if (typeof value === "number" && !Number.isFinite(value)) {
                            throw new Error("Non-finite number");
                        }
                        return value;
                    });
                    if (config.body === undefined) throw new Error("No JSON value");
                } catch {
                    throw makeError("InvalidJSONError", "Request body is not valid JSON");
                }

            } else if (options.data !== undefined) {

                if (
                    typeof options.data === "string" ||
                    options.data instanceof Blob ||
                    options.data instanceof FormData ||
                    options.data instanceof URLSearchParams ||
                    options.data instanceof ArrayBuffer ||
                    ArrayBuffer.isView(options.data)
                ) {
                    config.body = options.data;

                    if (options.data instanceof FormData) {
                        headers.delete("Content-Type");
                    }
                } else {
                    const form = new URLSearchParams();

                    appendParameters(form, options.data);

                    config.body = form;

                    if (!headers.has("Content-Type")) {
                        headers.set(
                            "Content-Type",
                            "application/x-www-form-urlencoded"
                        );
                    }
                }
            }
        }

        return {target, config, controller};
    }

    async function requestOnce(method, url, options = {}) {
        const {target, config, controller} = buildFetchConfig(method, url, options);

        const timeout = options.timeout === undefined
            ? 30
            : options.timeout;

        if (
            timeout !== null &&
            (
                !Number.isFinite(timeout) ||
                timeout <= 0 ||
                timeout > 2147483
            )
        ) {
            throw makeError(
                "RequestException",
                "Timeout must be a positive finite number or None"
            );
        }

        const maxResponseBytes =
            options.max_response_bytes === undefined
                ? 100 * 1024 * 1024
                : options.max_response_bytes;

        if (
            maxResponseBytes !== null &&
            (
                !Number.isSafeInteger(maxResponseBytes) ||
                maxResponseBytes <= 0
            )
        ) {
            throw makeError(
                "RequestException",
                "Invalid maximum response size"
            );
        }

        const record = {
            generation: globalThis.__streamx_generation,
            owner: options._streamx_owner,
            startedAt: performance.now(),
            reason: null
        };

        // Capture the original outgoing request before redirects. Never add it to logs.
        const prepared = options._streamx_prepared ?? api.PreparedRequest();
        if (!options._streamx_prepared) {
            prepared.method = config.method;
            prepared.url = target.href;
            prepared.headers = editableHeaders(config.headers);
            prepared.body = config.body instanceof URLSearchParams
                ? config.body.toString() : config.body ?? null;
            const selected = normalizeResponseHooks(options.hooks);
            prepared.hooks = convertJSON({response: selected.length ? selected :
                normalizeResponseHooks(options._streamx_session_hooks)});
            readyRequests.set(prepared, target.origin);
        }
        function fail(name, message) {
            const error = makeError(name, message);
            error.request = prepared;
            return error;
        }
        let receivedHeaders = false;
        activeRequests.set(controller, record);
        requestStats.started++;

        requestStats.peak_active = Math.max(
            requestStats.peak_active,
            activeRequests.size
        );

        const timer = timeout === null
            ? null
            : setTimeout(
                () => {
                    if (!controller.signal.aborted) {
                        record.reason = "timeout";
                        controller.abort();
                    }
                },
                timeout * 1000
            );

        let streaming = false;

        try {

            const sent = performance.now();
            const response = await fetch(target.href, config);
            receivedHeaders = true;
            const elapsed = performance.now() - sent;
            const metadata = {
                elapsed: duration(elapsed),
                links: convertJSON(parseLinks(response.headers.get("link")))
            };

            if (options.stream === true) {

                const result = createStreamingResponse(
                    response,
                    {
                        signal: controller.signal,

                        reason: () => record.reason,

                        error: fail,
                        maxResponseBytes,
                        metadata,
                        elapsed,

                        abort() {
                            if (!controller.signal.aborted) {
                                controller.abort();
                            }
                        },

                        finish(reason) {

                            if (timer !== null) {
                                clearTimeout(timer);
                            }

                            activeRequests.delete(controller);

                            if (reason === "completed") {
                                requestStats.completed++;
                            } else if (reason === "timeout") {
                                requestStats.timed_out++;
                            } else if (reason === "failed") {
                                requestStats.failed++;
                            } else {
                                requestStats.cancelled++;
                            }
                        }
                    }
                );

                Object.defineProperty(result, "request", {value: prepared,
                    configurable: true, writable: true, enumerable: false});
                streaming = true;

                return result;
            }

            async function readBinary() {
                if (maxResponseBytes === null ||
                    !response.body) {
                    return response.arrayBuffer();
                }

                const reader = response.body.getReader();
                const chunks = [];
                let size = 0;

                try {
                    while (true) {
                        const { done, value } =
                            await reader.read();

                        if (done) break;

                        size += value.byteLength;

                        if (size > maxResponseBytes) {
                            record.reason = "response_limit";

                            controller.abort();

                            throw makeError(
                                "RequestException",
                                "Maximum response size exceeded"
                            );
                        }

                        chunks.push(value);
                    }

                    const result = new Uint8Array(size);
                    let offset = 0;

                    for (const chunk of chunks) {
                        result.set(chunk, offset);
                        offset += chunk.byteLength;
                    }

                    return result.buffer;

                } finally {
                    try {
                        reader.releaseLock();
                    } catch {}
                }
            }

            const binary = await readBinary();

            const content = new Uint8Array(binary);

            const contentType =
                response.headers.get("content-type") || "";

            const charset = contentType.match(
                /(?:^|;)\s*charset\s*=\s*["']?([^;"'\s]+)/i
            )?.[1];

            let encoding = charset || "utf-8";
            let decoder;

            try {
                decoder = new TextDecoder(encoding);
            } catch {
                encoding = "utf-8";
                decoder = new TextDecoder(encoding);
            }

            const body = decoder.decode(content);

            const blob = new Blob(
                [binary],
                {
                    type: response.headers.get("content-type") ||
                        "application/octet-stream"
                }
            );

            requestStats.completed++;

            const result = {
                ...metadata,
                status_code: response.status,

                elapsed_ms:
                    performance.now() - record.startedAt,
                ok: responseOK(response),
                encoding,
                redirected: response.redirected,
                is_redirect: isRedirect(response),
                is_permanent_redirect: isPermanentRedirect(response),
                opaque_redirect:
                    response.type === "opaqueredirect",

                get text() {
                    try {
                        return new TextDecoder(
                            this.encoding || "utf-8"
                        ).decode(content);
                    } catch {
                        return body;
                    }
                },

                content,
                blob,

                content_length: content.byteLength,

                content_type:
                    response.headers.get("content-type") ||
                    "application/octet-stream",

                to_file(filename = "download") {
                    return new File(
                        [blob],
                        String(filename),
                        { type: blob.type }
                    );
                },
                url: response.url,
                reason: response.statusText,
                headers: responseHeaders(response.headers),

                get_header(name, fallback = null) {
                    return response.headers.get(
                        String(name)
                    ) ?? fallback;
                },

                close() {},

                json() {
                    try {
                        return convertJSON(JSON.parse(this.text));
                    } catch {
                        const error = fail("JSONDecodeError", "Response contains invalid JSON");
                        error.response = this;
                        throw error;
                    }
                },

                raise_for_status() {
                return raiseHTTPStatus(response, this, makeError);
            }
            };
            Object.defineProperty(result, "request", {value: prepared,
                configurable: true, writable: true, enumerable: false});
            Object.assign(result, readers(async function* () { yield content; },
                () => result.encoding, fail));
            return result;

        } catch (error) {

            if (record.reason === "lifecycle") {
                requestStats.cancelled++;

                throw Object.assign(
                    new Error("Obsolete HTTP request cancelled"),
                    { streamxControl: "stop" }
                );
            }

            if (record.reason === "response_limit") {
                requestStats.failed++;

                throw fail(
                    "ResponseTooLarge",
                    "Maximum response size exceeded"
                );
            }

            if (record.reason === "session_closed") {
                requestStats.cancelled++;

                throw fail(
                    "RequestException",
                    "HTTP session was closed"
                );
            }

            if (controller.signal.aborted) {
                requestStats.timed_out++;

                throw fail(
                    receivedHeaders ? "ReadTimeout" : "Timeout",
                    "HTTP request timed out"
                );
            }

            requestStats.failed++;

            throw fail(
                "ConnectionError",
                error.message || "HTTP connection failed"
            );

        } finally {
            if (!streaming) {
                if (timer !== null) clearTimeout(timer);
                activeRequests.delete(controller);
            }
        }
    }


    function normalizeResponseHooks(hooks) {
        if (hooks == null) return [];

        if (typeof hooks !== "object" || Array.isArray(hooks)) {
            throw makeError(
                "RequestException",
                "Hooks must be a mapping"
            );
        }

        for (const key of Object.keys(hooks)) {
            if (key.startsWith("__")) continue;

            if (key !== "response") {
                throw makeError(
                    "RequestException",
                    "Unsupported hook: " + key
                );
            }
        }

        const value = hooks.response;

        if (value == null) return [];

        const callbacks = Array.isArray(value)
            ? [...value]
            : [value];

        for (const callback of callbacks) {
            if (typeof callback !== "function") {
                throw makeError(
                    "RequestException",
                    "Response hooks must be callable"
                );
            }
        }

        return callbacks;
    }

    async function request(method, url, options = {}) {

        const requestHooks =
            normalizeResponseHooks(options.hooks);

        const responseHooks = requestHooks.length
            ? requestHooks
            : normalizeResponseHooks(options._streamx_session_hooks);

        async function dispatchResponseHooks(response) {
            // Metadata is attached before dispatch, including on streaming responses.
            let current = response;

            try {
                for (const callback of responseHooks) {
                    checkGeneration();

                    const replacement = await callback(current);

                    checkGeneration();

                    if (replacement !== undefined &&
                        replacement !== null) {
                        current = replacement;
                    }
                }

                return current;

            } catch (error) {
                if (options.stream === true) {
                    response.close();
                }

                throw error;
            }
        }

        const retries = options.retries ?? 0;
        const backoff = options.backoff ?? 0.5;

        if (!Number.isInteger(retries) || retries < 0 || retries > 5) {
            throw makeError(
                "RequestException",
                "Retries must be an integer between 0 and 5"
            );
        }

        if (!Number.isFinite(backoff) || backoff < 0 || backoff > 10) {
            throw makeError(
                "RequestException",
                "Backoff must be between 0 and 10 seconds"
            );
        }

        const retryNetworkErrors =
            options.retry_network_errors ?? false;

        if (typeof retryNetworkErrors !== "boolean") {
            throw makeError(
                "RequestException",
                "retry_network_errors must be a boolean"
            );
        }

        const safeMethods = ["GET", "HEAD", "OPTIONS"];
        const retryStatuses = [429, 502, 503, 504];

        const canRetry = safeMethods.includes(
            method.toUpperCase()
        );

        const generation = globalThis.__streamx_generation;

        function checkGeneration() {
            if (options._streamx_is_closed?.()) {
                throw makeError(
                    "RequestException",
                    "HTTP session is closed"
                );
            }

            if (generation !== globalThis.__streamx_generation) {
                throw Object.assign(
                    new Error("Obsolete HTTP execution"),
                    { streamxControl: "stop" }
                );
            }
        }

        async function waitForRetry(seconds) {
            const deadline =
                performance.now() + seconds * 1000;

            while (performance.now() < deadline) {
                checkGeneration();

                await new Promise(resolve =>
                    setTimeout(
                        resolve,
                        Math.min(
                            100,
                            Math.max(
                                0,
                                deadline - performance.now()
                            )
                        )
                    )
                );
            }

            checkGeneration();
        }

        for (let attempt = 0; ; attempt++) {

            checkGeneration();

            let response;

            try {
                response = await requestOnce(method, url, options);

            } catch (error) {

                if (error?.streamxControl) throw error;

                checkGeneration();

                const errorName =
                    error?.__class__?.__name__ ||
                    error?.name;

                if (
                    retryNetworkErrors &&
                    canRetry &&
                    attempt < retries &&
                    ["ConnectionError", "Timeout", "ReadTimeout"]
                        .includes(errorName)
                ) {
                    await waitForRetry(
                        Math.min(
                            backoff * Math.pow(2, attempt),
                            30
                        )
                    );

                    continue;
                }

                throw error;
            }

            checkGeneration();

            if (
                !canRetry ||
                attempt >= retries ||
                !retryStatuses.includes(response.status_code)
            ) {
                return dispatchResponseHooks(response);
            }

            let delay = Math.min(
                backoff * Math.pow(2, attempt),
                30
            );

            const retryAfter = Object.entries(
                response.headers || {}
            ).find(([key]) =>
                key.toLowerCase() === "retry-after"
            )?.[1];

            if (retryAfter != null) {
                const seconds = Number(retryAfter);

                const requestedDelay = Number.isFinite(seconds)
                    ? seconds
                    : (Date.parse(retryAfter) - Date.now()) / 1000;

                if (Number.isFinite(requestedDelay)) {
                    if (requestedDelay > 30) return dispatchResponseHooks(response);

                    delay = Math.max(delay, requestedDelay);
                }
            }

            if (options.stream === true) {
                response.close();
            }

            await waitForRetry(delay);
        }
    }

    function normalize(args) {
        const result = { ...(args[0] || {}) };
        delete result.__kwargtrans__;
        return result;
    }

    const api = {
        exceptions,
        configureExceptions,
        configurePythonTypes
    };

    for (const method of [
        "get", "post", "put", "patch",
        "delete", "head", "options"
    ]) {
        api[method] = (url, ...args) =>
            request(method, url, normalize(args));
    }

    api.py_get = api.get;
    api.codes = convertJSON({
        ok: 200, created: 201, accepted: 202, no_content: 204,
        moved_permanently: 301, found: 302, not_modified: 304,
        temporary_redirect: 307, permanent_redirect: 308, bad_request: 400,
        unauthorized: 401, forbidden: 403, not_found: 404, conflict: 409,
        unprocessable_entity: 422, too_many_requests: 429, server_error: 500,
        internal_server_error: 500, bad_gateway: 502, service_unavailable: 503,
        gateway_timeout: 504
    });

    api.request = (method, url, ...args) =>
        request(method, url, normalize(args));


    function mergeMapping(base, overrides) {
        const result = new Map();

        for (const mapping of [base, overrides]) {
            const grouped = new Map();

            for (const [key, value] of mappingEntries(mapping)) {
                const name = String(key);

                if (!grouped.has(name)) {
                    grouped.set(name, []);
                }

                if (value != null) {
                    grouped.get(name).push(
                        ...(Array.isArray(value)
                            ? value
                            : [value])
                    );
                }
            }

            for (const [key, values] of grouped) {
                if (values.length) {
                    result.set(key, values);
                } else {
                    result.delete(key);
                }
            }
        }

        return [...result.entries()];
    }


    // The transport remains private. Only prepared values are exposed to Python.
    const readyRequests = new WeakMap();
    const requestFields = [
        "method", "url", "headers", "files", "data", "params", "auth",
        "cookies", "hooks", "json"
    ];

    function requestFieldsFrom(args, fields) {
        const values = [...args];
        const last = values.at(-1);
        const kw = last && typeof last === "object" && Object.hasOwn(last, "__kwargtrans__")
            ? values.pop() : {};
        if (values.length > fields.length) {
            throw makeError("RequestException", "Too many request arguments");
        }
        const obj = {};
        values.forEach((value, i) => { obj[fields[i]] = value; });
        for (const [key, value] of Object.entries(kw)) {
            if (key === "__kwargtrans__" || (key === "constructor" && value === Object)) continue;
            if (!fields.includes(key) || Object.hasOwn(obj, key)) {
                throw makeError("RequestException", "Unexpected or duplicate option: " + key);
            }
            obj[key] = value;
        }
        return obj;
    }

    function editableHeaders(source) {
        const values = Object.assign(Object.create(null), Object.fromEntries(source));
        const lower = k => typeof k === "string" ? k.toLowerCase() : k;
        const lookup = (k, fallback = null) => values[lower(k)] ?? fallback;
        const put = (k, v) => {
            if (v == null) delete values[lower(k)];
            else values[lower(k)] = String(v);
            return true;
        };
        return new Proxy(values, {
            get(obj, key) {
                if (key === "py_get" || key === "get") return lookup;
                if (key === "__getitem__") return k => obj[lower(k)];
                if (key === "__setitem__") return put;
                if (key === "update" || key === "py_update") {
                    return items => mappingEntries(items).forEach(([k,v]) => put(k,v));
                }
                return obj[lower(key)];
            },
            set: (_, key, value) => put(key, value),
            has: (obj, key) => Object.hasOwn(obj, lower(key)),
            deleteProperty: (obj, key) => Reflect.deleteProperty(obj, lower(key))
        });
    }

    function fillPrepared(out, spec, merge) {
        if (!spec || typeof spec.method !== "string" || !spec.method || !spec.url) {
            throw makeError("RequestException", "A method and URL are required");
        }
        if (spec.cookies != null) {
            throw makeError("RequestException", "Use browser-managed cookies and credentials");
        }
        const {method, url, headers, files, data, params, auth, hooks, json} = spec;
        const opts = {headers, files, data: data ?? undefined, params, auth, hooks};
        if (data == null && json != null) opts.json = json;
        if (params != null && typeof params === "string" && merge) {
            opts.params = [...new URLSearchParams(params)];
        }
        const options = merge ? merge(opts) : opts;
        if (/^(GET|HEAD)$/i.test(method) && (data != null || files != null || opts.json !== undefined)) {
            throw makeError("RequestException", "Browser GET and HEAD requests cannot have a body");
        }
        const {target, config} = buildFetchConfig(method, url, options);
        const callbacks = normalizeResponseHooks(options.hooks);
        const effective = callbacks.length ? callbacks :
            normalizeResponseHooks(options._streamx_session_hooks);
        out.method = config.method;
        out.url = target.href;
        out.headers = editableHeaders(config.headers);
        out.body = config.body instanceof URLSearchParams
            ? config.body.toString() : config.body ?? null;
        out.hooks = convertJSON({response: effective});
        readyRequests.set(out, target.origin);
        return out;
    }

    api.PreparedRequest = function PreparedRequest() {
        const out = {
            method: null, url: null, headers: editableHeaders(new Headers()),
            body: null, hooks: convertJSON({response: []}),
            prepare(...args) {
                fillPrepared(out, requestFieldsFrom(args, requestFields));
            },
            get path_url() {
                const url = validateNetworkURL(out.url, "http");
                return url.pathname + url.search;
            }
        };
        return out;
    };

    api.Request = function Request(...args) {
        const spec = {
            headers: convertJSON({}), hooks: convertJSON({response: []}),
            ...requestFieldsFrom(args, requestFields)
        };
        spec.prepare = () => fillPrepared(api.PreparedRequest(), spec);
        return spec;
    };

    function Session() {
        let closed = false;
        const owner = Symbol("HTTP session");

        const session = {
            hooks: convertJSON({response: []}),
            headers: convertJSON({}),
            params: convertJSON({}),
            auth: null,
            bearer_token: null,
            timeout: 30,
            stream: false,
            retries: 0,
            retry_network_errors: false,
            backoff: 0.5,
            allow_redirects: undefined,
            max_response_bytes: 100 * 1024 * 1024,
            credentials: "same-origin" 
        };

        function sessionRequest(method, url, args) {
            if (closed) {
                return Promise.reject(
                    makeError(
                        "RequestException",
                        "HTTP session is closed"
                    )
                );
            }

            return request(method, url, sessionOptions(normalize(args)));
        }

        function sessionOptions(options) {

            const headers = Object.create(null);

            for (const mapping of [
                session.headers,
                options.headers
            ]) {
                for (const [key, value] of Object.entries(mapping || {})) {
                    if (typeof value === "function") continue;
                    if (key.startsWith("__")) continue;

                    const name = key.toLowerCase();

                    if (value == null) {
                        delete headers[name];
                    } else {
                        headers[name] = value;
                    }
                }
            }

            return {
                ...options,
                _streamx_owner: owner,
                _streamx_session_hooks: session.hooks,
                stream: options.stream ?? session.stream,
                _streamx_is_closed: () => closed,

                bearer_token:
                    options.bearer_token === undefined
                        ? (options.auth != null ? null : session.bearer_token)
                        : options.bearer_token,

                retries:
                    options.retries === undefined
                        ? session.retries
                        : options.retries,

                retry_network_errors:
                    options.retry_network_errors === undefined
                        ? session.retry_network_errors
                        : options.retry_network_errors,

                backoff:
                    options.backoff === undefined
                        ? session.backoff
                        : options.backoff,

                allow_redirects:
                    options.allow_redirects === undefined
                        ? session.allow_redirects
                        : options.allow_redirects,

                max_response_bytes:
                    options.max_response_bytes === undefined
                        ? session.max_response_bytes
                        : options.max_response_bytes,
                credentials: options.credentials === undefined
                    ? session.credentials
                    : options.credentials,
                headers,
                params: mergeMapping(
                    session.params,
                    typeof options.params === "string"
                        ? [...new URLSearchParams(options.params)] : options.params
                ),
                auth: options.auth === undefined
                    ? (options.bearer_token != null ? null : session.auth)
                    : options.auth,
                timeout: options.timeout === undefined
                    ? session.timeout
                    : options.timeout
            };
        }

        for (const method of [
            "get", "post", "put", "patch",
            "delete", "head", "options"
        ]) {
            session[method] = (url, ...args) =>
                sessionRequest(method, url, args);
        }

        session.prepare_request = spec => {
            if (closed) throw makeError("RequestException", "HTTP session is closed");
            return fillPrepared(api.PreparedRequest(), spec, sessionOptions);
        };

        session.send = async (prepared, ...args) => {
            if (closed) throw makeError("RequestException", "HTTP session is closed");
            if (!readyRequests.has(prepared)) {
                throw makeError("RequestException", "Expected a prepared request");
            }
            const allowed = ["timeout", "stream", "allow_redirects", "credentials",
                "max_response_bytes", "retries", "retry_network_errors", "backoff"];
            const overrides = normalize(args);
            if (overrides.constructor === Object) delete overrides.constructor;
            for (const key of Object.keys(overrides)) {
                if (!allowed.includes(key)) {
                    throw makeError("RequestException", "Unsupported send option: " + key);
                }
            }
            const target = validateNetworkURL(prepared.url, "http");
            if (target.origin !== readyRequests.get(prepared)) {
                throw makeError("InvalidURL", "Prepare a new request before changing the origin");
            }
            if (/^(GET|HEAD)$/i.test(prepared.method) && prepared.body != null) {
                throw makeError("RequestException", "Browser GET and HEAD requests cannot have a body");
            }
            // Use the edited request as-is. Do not reapply session auth or params.
            const options = {
                _streamx_owner: owner, _streamx_is_closed: () => closed,
                timeout: session.timeout, retries: session.retries, backoff: session.backoff,
                retry_network_errors: session.retry_network_errors,
                max_response_bytes: session.max_response_bytes,
                credentials: session.credentials, allow_redirects: session.allow_redirects,
                stream: session.stream,
                ...overrides,
                headers: Object.fromEntries(Object.entries(prepared.headers)),
                data: prepared.body ?? undefined, hooks: prepared.hooks,
                _streamx_prepared: prepared
            };
            return request(prepared.method, target.href, options);
        };

        session.py_get = session.get;

        session.request = (method, url, ...args) =>
            sessionRequest(method, url, args);

        session.close = () => {
            if (closed) return;

            closed = true;
            cancelSessionRequests(owner);
        };

        session.__enter__ = () => session;

        session.__exit__ = () => {
            session.close();
            return false;
        };

        return session;
    }

    api.Session = Session;
    api.auth = {
        HTTPBasicAuth(username, password) {
            if (typeof username !== "string" || typeof password !== "string") {
                throw makeError("RequestException", "Basic authentication needs two strings");
            }
            return [username, password];
        }
    };

    api.cancelObsoleteRequests = cancelObsoleteRequests;
    api.getRequestStats = getRequestStats;

    return api;
}
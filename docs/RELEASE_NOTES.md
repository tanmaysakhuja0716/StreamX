# ViewBolt release notes

## 0.8.0

### StreamX is now ViewBolt

- Install `viewbolt-ui` and use `import viewbolt as ui` in a new app.
- For an existing app, change `import streamx as st` to `import viewbolt as st` to keep all your widget calls.
- Run `viewbolt run app.py` for development or `viewbolt build app.py` for a static build.
- The CLI, compiler, browser runtime, examples and documentation now use ViewBolt.
- Update `STREAMX_` environment variables to `VIEWBOLT_` and `# streamx: full` to `# viewbolt: full`.
- Existing releases remain under their original package name. Rebuild older apps before deploying.

See the [migration guide](docs/MIGRATION.md) for storage and integration details.

## 0.7.0

StreamX adds HTTPX2 alongside Requests. A single Python app can use either client or both. Static builds include the HTTP clients detected in the application and its local modules.

### Local compatibility results

- Requests matched 135 of 135 comparable cases against Python Requests 2.32.3. Nine StreamX batch checks passed.
- HTTPX2 matched 133 of 133 comparable cases against Python HTTPX2 2.18.4 after a fix for prepared request URLs. Five separate Requests authentication checks passed.
- Each comparison reported seven browser-specific cases separately, covering manual redirects, redirect history and cookie handling. These results cover the tested operations only.

### Browser HTTP clients and live updates

- Use `import requests` or `import httpx2`. The browser bundles adapt selected upstream code through Transcrypt and use Fetch for network access.
- HTTPX2 supports selected `Client` and `AsyncClient` operations, including building and sending prepared requests. For a local example, see `examples/http_ports`.
- StreamX extends Requests with `get_many()` and `request_many()` on the module and on sessions. Independent requests run concurrently and results retain input order. The default concurrency limit is four.
- The `bearer_token` shortcut sets the Authorization header. Browser-managed cookies use the separate `credentials` option. Browser policies still apply to cookies, redirects and cross-origin requests.
- Receive server-sent events with `st.sse()` or exchange messages with `st.websocket()`. See `examples/realtime`.

### Selective updates

- Expanded Beniget-based dependency tracking for supported widget inputs, button conditions and callbacks.
- Supported HTTP reads can skip a new request when an unrelated input changes. Applications outside the supported patterns continue to use full reruns.

### Dynamic paths

- Use a route such as `tickets/{ticket_id:int}` with `st.Page`. Read the current path with `st.route_path` and captured values with `st.route_params`. See `examples/dynamic_routes`.

### Uploaded files and debugging

- Read selected uploads with `st.files.read_text()`, `st.files.read_bytes()` and `st.files.read_csv()`. Supported `with open(upload, ...)` blocks operate on user-selected files.
- Development diagnostics can map supported browser errors back to Python files and line numbers.

## 0.6.0

### New Features

- Added browser context information through `st.context`.
- Added interactive pagination through `st.pagination`.
- Expanded browser-compatible Python Requests functionality.
- Improved hybrid Python package compatibility.

### Browser Context and Pagination

- Added `st.context` for accessing browser locale, timezone, UTC offset, application URL and embedding information.
- Added `st.pagination` for navigating paginated application content.

### Expanded Requests Compatibility

- Improved HTTP request parameter validation.
- Added clearer diagnostics for invalid and duplicate arguments.
- Improved query parameters, JSON, form data and file handling.
- Improved HTTP response handling and timeout compatibility.
- Added timeout tuple compatibility.
- Verified 135 out of 135 comparable checks against Python Requests 2.32.3.
- Documented seven browser-specific differences involving manual redirects, redirect history and cookie handling.

### Python Package Compatibility

- Improved automatic submodule import routing.
- Added support for selected package resources accessed through open().
- Improved compatibility with pure-Python third-party libraries.

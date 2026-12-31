# Backend Integration

ViewBolt separates frontend execution from backend services.

The browser handles supported UI and application logic.
A backend handles trusted operations and shared resources.

## Architecture

    ViewBolt Browser Application
                |
          HTTP / WebSocket
                |
          Backend Service
                |
       Database / Business Logic

## HTTP Requests

```python
import viewbolt as st
import requests

if st.button("Fetch Users"):
    response = requests.get(
        "http://127.0.0.1:9012/users"
    )

    if response.status_code == 200:
        st.dataframe(response.json())
```

Supported HTTP functionality includes:

- GET, POST, PUT, PATCH and DELETE
- HEAD and OPTIONS
- Query parameters
- JSON request bodies
- Headers
- Form data and file uploads
- Timeouts
- Selected authentication options
- Response status, text and JSON
- Request sessions
- Selected retry behavior
- Streaming responses

This is a browser-compatible requests implementation,
not complete native Python requests compatibility.

## FastAPI Example

Install backend dependencies separately:

    python -m pip install fastapi uvicorn

Create backend.py:

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:8765",
        "http://127.0.0.1:8765"
    ],
    allow_methods=["*"],
    allow_headers=["*"]
)

users = [{"name": "Tanmay"}]

@app.get("/users")
def get_users():
    return users

@app.post("/users")
def add_user(user: dict):
    users.append(user)
    return {"success": True}
```

Start the backend:

    python -m uvicorn backend:app --port 9012

Create the ViewBolt frontend app.py:

```python
import viewbolt as st
import requests

url = "http://127.0.0.1:9012/users"

name = st.text_input("Name")

if st.button("Add User"):
    if name:
        response = requests.post(
            url,
            json={"name": name}
        )

        if response.status_code == 200:
            st.success("User added")

if st.button("Fetch Users"):
    response = requests.get(url)

    if response.status_code == 200:
        st.session_state.users = response.json()

if "users" in st.session_state:
    st.dataframe(st.session_state.users)
```

Start ViewBolt:

    viewbolt run app.py

This demonstration uses in-memory backend data.
It is not a production authentication or database system.

## Streaming and WebSockets

ViewBolt includes browser-side HTTP streaming and
WebSocket runtime functionality.

These capabilities support scenarios such as:

- Incremental responses
- Live notifications
- Real-time updates
- Interactive backend communication

WebSocket runtime behavior has been regression tested.
Full native Python WebSocket library compatibility
is not implied.

## Production Security

- Use HTTPS and secure WebSockets where applicable.
- Configure backend CORS appropriately.
- Validate all incoming data.
- Authenticate users on the backend.
- Enforce authorization on every protected operation.
- Keep database credentials and private API keys
  exclusively on trusted backend infrastructure.

Never treat compiled frontend JavaScript as private code.

## Why This Architecture?

Moving frontend execution into the browser can reduce
the need for server-side UI computation.

Instead of using server CPU and memory for every supported
frontend interaction, ViewBolt utilizes the computing
resources already available on the user's device.

Backend resource consumption still depends on API traffic,
database operations and application-specific workloads.

## Requests Compatibility in v0.8.0

ViewBolt provides browser-compatible HTTP functionality
through its JavaScript Requests adapter.

### HTTP Features

- GET, POST, PUT, PATCH, DELETE, HEAD and OPTIONS
- Query parameters, JSON and form submissions
- Multipart file uploads
- Basic and bearer authentication
- Session-level configuration
- Response hooks
- Request preparation and Session.send()
- Configurable timeouts and retries
- Response status validation
- Case-insensitive response header lookup
- Response timing and pagination links
- Streaming, Unicode decoding and binary content
- Configurable response size limits
- Extended exception handling

### Example

    import viewbolt as st
    import requests

    session = requests.Session()
    request = requests.Request(
        "GET",
        "https://api.example.com/users"
    )
    prepared = session.prepare_request(request)
    response = session.send(prepared, timeout=10)
    response.raise_for_status()
    st.write(response.json())
    session.close()

### Browser Limitations

HTTP communication remains subject to browser security
policies, CORS, credential restrictions and HTTPS rules.

Some native Requests functionality, including custom
transport adapters, proxy configuration and certificate
management, is unavailable.

The ViewBolt Requests adapter provides a supported subset
of the Python Requests API.

## Reactive execution

See [reactive execution](REACTIVE_RUNTIME.md) for automatic mode selection, HTTP examples and fallback rules.

## Updates in v0.6.0

### Expanded Requests Compatibility

- Improved HTTP request parameter validation.
- Added clearer diagnostics for invalid and duplicate arguments.
- Improved query parameters, JSON, form data and file handling.
- Improved HTTP response handling and timeout compatibility.
- Added timeout tuple compatibility.
- Verified 135 out of 135 comparable checks against Python Requests 2.32.3.
- Documented seven browser-specific differences involving manual redirects, redirect history and cookie handling.

## Updates in v0.7.0

### Browser HTTP clients and live updates

- Use `import requests` or `import httpx2`. The browser bundles adapt selected upstream code through Transcrypt and use Fetch for network access.
- HTTPX2 supports selected `Client` and `AsyncClient` operations, including building and sending prepared requests. For a local example, see `examples/http_ports`.
- ViewBolt extends Requests with `get_many()` and `request_many()` on the module and on sessions. Independent requests run concurrently and results retain input order. The default concurrency limit is four.
- The `bearer_token` shortcut sets the Authorization header. Browser-managed cookies use the separate `credentials` option. Browser policies still apply to cookies, redirects and cross-origin requests.
- Receive server-sent events with `st.sse()` or exchange messages with `st.websocket()`. See `examples/realtime`.

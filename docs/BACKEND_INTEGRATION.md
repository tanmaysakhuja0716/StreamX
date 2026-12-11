# Backend Integration

StreamX separates frontend execution from backend services.

The browser handles supported UI and application logic.
A backend handles trusted operations and shared resources.

## Architecture

    StreamX Browser Application
                |
          HTTP / WebSocket
                |
          Backend Service
                |
       Database / Business Logic

## HTTP Requests

```python
import streamlit as st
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

Create the StreamX frontend app.py:

```python
import streamlit as st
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

Start StreamX:

    streamx run app.py

This demonstration uses in-memory backend data.
It is not a production authentication or database system.

## Streaming and WebSockets

StreamX includes browser-side HTTP streaming and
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
frontend interaction, StreamX utilizes the computing
resources already available on the user's device.

Backend resource consumption still depends on API traffic,
database operations and application-specific workloads.

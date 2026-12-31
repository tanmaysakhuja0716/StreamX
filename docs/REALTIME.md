# Live updates in ViewBolt

Use SSE to receive server events and a WebSocket when both ends send data.
The browser connects directly to your backend. Each tab owns its connections.
The ViewBolt dev server is only used to serve the frontend during development.

## Dashboard and chat on localhost

From the repository root, start the example backend.

    python -m pip install fastapi 'uvicorn[standard]'
    python examples/realtime/server.py

In a second terminal at the repository root, run the local ViewBolt build.

    export PYTHONPATH="$PWD${PYTHONPATH:+:$PYTHONPATH}"
    cd examples/realtime
    viewbolt run app.py

Open http://localhost:8765/ in two tabs. The SSE clock should tick once per
second. Both chat tabs should receive the same broadcast. Send /drop to
interrupt one socket. Disconnect stops automatic retries. Pause dashboard
closes SSE. Resume creates a new stream. Each room keeps the last 25 messages.
The demo is loopback-only, uses one process and has no authentication or
durable message history. Install the demo dependencies only on the backend.

## Python API

```python
import viewbolt as st

feed = st.sse("/api/events", events=["price"], key="prices")
price = feed.json_value("price", 0)
st.metric("Price", price)
room = st.websocket("wss://example.org/chat", key="chat", auto_connect=True, reconnect=True)
draft = st.text_input("Message")
if st.button("Send", disabled=not room.connected):
    room.send(draft)
st.code(room.transcript)
```

- SSE auto-connects and uses the browser's reconnect policy by default.
  The default message event is always included. Add named events with
  `events`. Cross-origin cookie use is opt-in via `with_credentials=True`.
  Native EventSource does not take arbitrary headers. A server may send
  `id` and `retry` fields. A manual reopen creates a fresh EventSource.
- WebSockets still default to manual `connect()`. Opt in to automatic
  connection and reconnect separately. Subprotocols go in `protocols`.
  Transient failures use randomized exponential backoff with defaults of
  `retry_ms=500`, `max_retry_ms=15000` and `max_retries=8`. A stable 10-second
  connection resets the retry counter. Explicit close, normal closure
  and selected policy or protocol failures stop retries. Sends require
  an open socket. Text and binary payloads are passed through, other
  serializable values use JSON. The client never replays outgoing messages.
- Both handles expose `connected`, `status`, `latest`, `last_error`, `received`,
  `reconnects`, `dropped`, `transcript`, `event_name`, `last_event_id` and
  `close_code`. `json_value("field", fallback)` reads a top-level scalar from
  the newest buffered JSON message. Missing, invalid and nested fields use
  the fallback. Explicit JSON null stays None.
- Use `connect()`, `reconnect()`, `close()` and `clear_messages()` in button
  actions. Closing keeps local history. `dispose()` clears history and
  removes the registry entry. Full execution also supports `receive()`
  (remove oldest), `get_messages()` (copy), and `get_buffer_stats()`.
- Default history limits are 1,000 messages and 10 MiB of payload
  (`max_messages`, `max_bytes`). Oldest messages are evicted first.
  Single oversized messages are dropped. Outgoing WebSocket buffering
  defaults to 5 MiB (`max_send_buffer`). These are client queue limits.
  Enforce appropriate rates and payload limits on your backend as well.

## Lifecycle and reactive coverage

Use one unique key per transport type and endpoint. Matching calls renew
their connection on reruns. A changed URL, options or route replaces it.
Channels absent from the next full run are disposed. Page hide closes all
transports. Restoring a cached page runs the app again. Keep declarations at
the app level. On an account change, dispose old connections before reuse.

The realtime planner accepts top-level assignments with a literal URL,
static settings, scalar reads, and single-action buttons. Reactive send
accepts a string literal or an earlier text input. Events are coalesced per
animation frame. Outputs see the newest snapshot, while history retains
messages within the configured limits. Use server event IDs and replay logic
for reliable recovery across disconnects.

Complex scopes, mixed HTTP workflows, dynamically computed endpoints and
binary data processing can use full reruns. Avoid unconditional writes in
rerunning code. The local demo deliberately keeps the server and app simple.

Inspect `window.__viewbolt_realtime_stats()` in the console for per-channel
origin, status, queue size, delivered events and retries. The reactive
diagnostic uses planner `realtime` and phase `stream` for live updates.

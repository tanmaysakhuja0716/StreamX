# Concurrent HTTP requests

ViewBolt extends the browser Requests adapter with two explicit batch methods.
Both return results in input order. Existing calls keep their normal ordering.
Use independent operations only. Each concurrent request can finish in any order.

```python
import requests

responses = requests.get_many(
    ["/api/profile", "/api/orders", "/api/alerts"],
    max_concurrency=3, timeout=10,
)
names = responses[0].json()
```

For mixed methods or per-item settings, pass a list of dictionaries. Each one needs
a method and URL. Item options override shared batch options at the top level.
For example, item headers replace batch headers. Session defaults still apply.

```python
client = requests.Session()
client.headers = {"Accept": "application/json"}
responses = client.request_many([
    {"method": "GET", "url": "/api/profile"},
    {"method": "GET", "url": "/api/orders", "params": {"page": 2}},
    {"method": "HEAD", "url": "/api/export"},
], timeout=10, max_concurrency=2)
```

- Both methods work on the module and on a Session. They are ViewBolt extensions.
- The limit is per batch, defaults to 4, and accepts integers from 1 through 32.
  It includes in-progress retries. The browser and server may allow less concurrency.
- Responses are buffered. Streaming is supported through individual calls only.
  Limit batch sizes because returned bodies remain in memory.
- Timeouts apply to individual request attempts after dispatch. Waiting in the
  batch queue is excluded. Empty lists return an empty list.
- By default a request exception stops queued jobs. Calls already dispatched finish
  before the first error is raised. With `return_exceptions=True`, individual
  failures occupy their own result slots. Invalid batch definitions, session
  closure and obsolete executions still stop the batch. HTTP 4xx/5xx are
  responses, so inspect status or call `raise_for_status()`.
- A batch is not atomic. A failed operation cannot roll back earlier writes.
  Put writes behind explicit user actions. Never depend on ordering within a batch.
  Only send shared credentials to a list of trusted destinations.

## Reactive subset

A direct `requests.get_many([...])` assignment followed by one `st.write(...)`
can use the HTTP scheduler. Use literal response indices with `.text`, `.ok`,
`.status_code` or `.json()` and fixed JSON keys. Supported options are
`max_concurrency`, `timeout`, and static-key `headers` or `params` dictionaries
with scalar values. A replaced batch cancels obsolete reads. Other patterns
including mixed calls use ordinary application execution with concurrent I/O.

For a local comparison, start `python server.py` in the example directory and
`viewbolt run app.py` in a second terminal there. Run each button once, waiting
for completion. The server measures from the first arrival until the third
delay finishes. Its peak counts simultaneous handlers, not open sockets.

# Reactive execution

Reactive execution is experimental in StreamX 0.4.0. Save this example
as `app.py` with the directive on the first line, then run `streamx run app.py`.

```python
# streamx: reactive
import streamx as st

units = st.slider("Units", 1, 10, 2)
customer = st.text_input("Customer", "Tanmay")
total = units * 100
st.write("Total", total)
st.write("Customer", customer)
```

## What runs after an edit?

On the first render StreamX initializes widgets, calculations and outputs.
The compiler tracks which statements read each value. A committed edit
schedules the affected blocks in dependency order. When two inputs change
in the same batch, a shared output runs once.

In the example, changing Units updates Total. Editing Customer updates
only the customer output. Live text inputs keep their configured delay.

## State and HTTP

Selected counter actions, session state updates and conditional sections
can participate in the graph. See the [counter](../examples/reactive_counter/)
and [catalog](../examples/reactive_catalog/) examples.

For supported GET and display pairs, changing unrelated inputs skips
the request. Changing a request dependency can trigger a new read.
A network response still takes time. Keep writes behind explicit actions.
Automatic writes can fall back to full execution and repeat on reruns.
See the [HTTP example](../examples/reactive_http/).

## Compatibility and debugging

Omit the directive to keep full reruns. Unsupported patterns, including
hybrid third-party imports in this release, can select full execution for
the entire app. Syntax errors still surface. Reactive execution does not
move CPU work to a background thread.

Inspect `JSON.stringify(window.__streamx_reactive)` in the browser console
after an interaction. In reactive mode, inspect `executed` and `outputs`.
For a fallback, inspect `mode` and `reason`. These diagnostics are experimental.

## Local benchmark

Safari on an M1 MacBook Pro, local production builds, two warm-ups and
12 measured customer-name edits per case. The name did not affect the
calculation or the HTTP request. Times measure input event to DOM update.

| Workload | Mode | Median | p95 | Full reruns | GETs |
|---|---|---:|---:|---:|---:|
| CPU | Full | 249 ms | 252 ms | 12 | 0 |
| CPU | Reactive | 3 ms | 4 ms | 0 | 0 |
| HTTP | Full | 335 ms | 344 ms | 12 | 12 |
| HTTP | Reactive | 2 ms | 3 ms | 0 | 0 |

These figures include differences in scheduling delays. They measure
unrelated edits on one device. They do not measure initial load, server
throughput or the time to complete a required request.

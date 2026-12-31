# Reactive execution

ViewBolt 0.8.0 analyzes apps automatically during development and production
builds. Save this example as `app.py` and run `viewbolt run app.py`.

```python
import viewbolt as st

units = st.slider("Units", 1, 10, 2)
customer = st.text_input("Customer", "Tanmay")
total = units * 100
st.write("Total", total)
st.write("Customer", customer)
```

## What runs after an edit?

On the first render ViewBolt initializes widgets, calculations and outputs.
The compiler tracks which statements read each value. A committed edit
schedules the affected blocks in dependency order. When two inputs change
in the same batch, a shared output runs once.

In the example, changing Units updates Total. Editing Customer updates
only the customer output. Live text inputs keep their configured delay.

## How ViewBolt chooses a plan

The standard planner runs first. For eligible calculations it cannot handle,
the advanced planner uses Beniget and gast at compile time to trace which
definitions each statement reads. The browser runs the resulting blocks.
If neither planner accepts the app, ViewBolt uses full reruns for the whole app.

### Reuse intermediate results

```python
import viewbolt as st

qty = st.slider("Quantity", 1, 50, 5)
delivery = st.slider("Delivery", 0, 50, 10)
member = st.checkbox("Member")
discount = st.slider("Discount", 0, 20, 2)

values = [i * i for i in range(qty)]
subtotal = sum(values)
count = len(values)
if member:
    price = subtotal - discount
else:
    price = subtotal
payable = price + delivery

st.write("Count", count)
st.write("Payable", payable)
```

The initial count is 5 and the payable amount is 40. With Member off,
changing Discount leaves both outputs unchanged. Turn Member on to apply
the latest discount. Changing Delivery reuses the previously computed price.

See [checkout](../examples/advanced_checkout/app.py) and
[independent calculations](../examples/advanced_regions/app.py).

### Local helpers

The [multi-file example](../examples/advanced_local/app.py) imports
`quote` from `sx_pricing.py`, which imports `batch_cost` from `sx_costs.py`.
Keep the ViewBolt import first, followed by direct imports such as
`from sx_pricing import quote` before widget declarations. The advanced
planner accepts selected functions with scalar inputs and results.
Aliases, relative imports, module initialization with side effects and
circular dependencies are outside this local planner's supported subset.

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

To keep full reruns, put `# viewbolt: full` on the first line. The old
`# viewbolt: reactive` directive is optional. During development, setting
`VIEWBOLT_ADVANCED=0` before running or building disables only the advanced
planner. The standard planner remains available.

Unsupported patterns, including
hybrid third-party imports in this release, can select full execution for
the entire app. Syntax errors still surface. Reactive execution does not
move CPU work to a background thread.

Inspect `JSON.stringify(window.__viewbolt_reactive)` in the browser console
after an interaction. In reactive mode, inspect `executed` and `outputs`.
For a fallback, inspect `mode` and `reason`. These diagnostics are experimental.

When `planner` is `advanced`, the advanced planner selected the graph.
An empty `executed` array can be expected after editing an inactive input.

## Local production checks for 0.5.0

Each app received 12 edits in each mode. Expected outputs were calculated
in CPython. The automatic builds used the advanced planner.

| App | Full mode | Automatic mode | Full reruns in automatic mode | Edits with no blocks executed |
|---|---:|---:|---:|---:|
| Warehouse | 12/12 | 12/12 | 0 | 0 |
| Tariff | 12/12 | 12/12 | 0 | 5 |
| Dispatch | 12/12 | 12/12 | 0 | 0 |

The five Tariff edits changed an inactive rate. These checks cover correctness
and scheduling on three examples.

### Local advanced planner timing

In a separate production-build comparison, Dispatch and Tariff each received
40 dependent and 20 unrelated edits per mode. Both apps recorded a median
of 154 ms with the advanced planner disabled and 1 ms with it enabled for
each edit category. The disabled builds used full reruns. The measurements
include scheduling delays and cannot isolate computation speed.

## Earlier local benchmark (0.4.0)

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

## Updates in v0.7.0

### Selective updates

- Expanded Beniget-based dependency tracking for supported widget inputs, button conditions and callbacks.
- Supported HTTP reads can skip a new request when an unrelated input changes. Applications outside the supported patterns continue to use full reruns.

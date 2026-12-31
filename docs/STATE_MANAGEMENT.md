# State Management

ViewBolt manages frontend application state in the browser.

Widget interactions can trigger application execution
without sending a Python UI rerun request to a server.

## Session State

```python
import viewbolt as st

if "count" not in st.session_state:
    st.session_state.count = 0

if st.button("Increment"):
    st.session_state.count += 1

st.write(st.session_state.count)
```

Session state persists across application reruns
and supported internal page navigation.

A full browser refresh normally resets in-memory
session state.

## Widget Callbacks

```python
if "count" not in st.session_state:
    st.session_state.count = 0

def increment(amount):
    st.session_state.count += amount

st.button(
    "Add Five",
    on_click=increment,
    args=(5,)
)

st.write(st.session_state.count)
```

## Explicit Reruns

Use st.rerun() when application execution must restart.

Use st.stop() to stop the current execution flow.

## Caching

```python
@st.cache_data
def calculate(value):
    return value * 2

st.write(calculate(10))
```

ViewBolt also provides cache_resource support.

Caching behavior is browser-side and should not be
treated as a shared server cache across users.

## Fragments

ViewBolt provides fragment support for organizing
interactive application sections.

Fragment behavior should not be assumed to match
every Streamlit execution and isolation guarantee.

## Persistent Local Storage

```python
st.local_storage.set("username", "Tanmay")

name = st.local_storage.get("username", "Guest")

st.write(name)
```

Local storage can survive browser refreshes.

## Browser Session Storage

```python
st.session_storage.set("status", "Active")

st.write(st.session_storage.get("status"))
```

Browser session storage generally survives refreshes
within the same tab's page session.

## Storage API Reference

Both storage interfaces provide:

| Method | Purpose |
|---|---|
| get(key, default) | Read a value |
| set(key, value) | Store a value |
| remove(key) | Delete a value |
| has(key) | Check whether a key exists |
| keys() | List stored keys |
| values() | List stored values |
| items() | List key-value pairs |
| size() | Count stored keys |
| clear() | Remove namespaced values |
| setdefault(key, value) | Initialize missing values |
| pop(key, default) | Read and remove a value |

Storage values are serialized using the JSON bridge.

Storage operations are scoped to the configured namespace.

Browser storage is also subject to origin isolation,
browser policies and storage limits.

## Security

Browser storage is accessible to client-side code.

Do not store private credentials, passwords or
sensitive authentication secrets.

ViewBolt includes warnings for potentially sensitive
storage key names, but these warnings do not make
browser storage secure.

Storage access can fail when blocked by browser policy
or when the storage quota is exceeded.

# Multipage Applications

StreamX supports multipage applications using
Streamlit-inspired navigation APIs.

## Function-Based Pages

```python
import streamlit as st

def home():
    st.title("Home")
    st.write("Welcome to StreamX")

def dashboard():
    st.title("Dashboard")
    st.metric("Users", 120)

def settings():
    st.title("Settings")
    st.checkbox("Enable notifications")

pg = st.navigation([
    st.Page(home, title="Home", default=True),
    st.Page(
        dashboard,
        title="Dashboard",
        url_path="dashboard"
    ),
    st.Page(
        settings,
        title="Settings",
        url_path="settings"
    )
])

pg.run()
```

## File-Based Pages

StreamX also supports discovering and compiling
supported Python page files.

Organize larger applications into separate modules
and page files.

## Navigation Features

- Function-based pages
- File-based pages
- Default pages
- Custom URL paths
- Grouped navigation
- Conditional navigation
- Page visibility options
- Browser history integration
- Direct page URLs
- Internal page links

## State Across Pages

In-memory session state can be shared across
supported internal page navigation.

Use persistent browser storage when values must
survive full browser refreshes.

## Conditional Navigation

Applications may select available pages according
to application state.

This is useful for presenting different interfaces
to different users.

However, hiding a page is not a security mechanism.

Protected data and operations must be authorized
by the backend.

## Production Routing

Production hosting must provide SPA fallback routing.

Without appropriate fallback configuration, refreshing
a nested page URL may return a 404 response.

See [Deployment](DEPLOYMENT.md) for root and
subdirectory hosting.

## Updates in v0.7.0

### Dynamic paths

- Use a route such as `tickets/{ticket_id:int}` with `st.Page`. Read the current path with `st.route_path` and captured values with `st.route_params`. See `examples/dynamic_routes`.

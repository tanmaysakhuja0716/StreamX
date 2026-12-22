# StreamX release notes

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

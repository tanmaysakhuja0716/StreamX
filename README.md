# StreamX

[![PyPI](https://img.shields.io/pypi/v/streamx-ui)](https://pypi.org/project/streamx-ui/)
[![Python](https://img.shields.io/pypi/pyversions/streamx-ui)](https://pypi.org/project/streamx-ui/)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)


### Write Python. Run in the Browser.

StreamX is a client-side Python frontend framework designed
to build interactive web applications using familiar
Streamlit-style Python syntax.

It compiles supported Python application code into JavaScript
and executes frontend logic directly inside the user's browser.

No React. No WebAssembly-based Python runtime.
No persistent Python UI server required in production.

## Why StreamX?

StreamX was created to address a fundamental architectural
challenge in server-driven Python frontend frameworks:
dependence on server-side computing resources for application
execution and interactive UI updates.

Traditional Streamlit applications execute Python application
logic on a server. User interactions can trigger server-side
execution and communication between the browser and server.

As applications grow and more users connect, this architecture
can increase server-side CPU, memory and communication demands.

StreamX explores a different approach:

Instead of relying on a Python server for frontend execution,
why not utilize the computing resources already available
on each user's device?

StreamX shifts supported frontend logic, widget interactions,
callbacks and application state into the browser, allowing
the user's local hardware to handle frontend computation.

This architecture is designed to reduce dependence on
server-side frontend execution while preserving the simplicity
of writing applications in Python.

## Architecture

Traditional server-driven architecture:

    Browser <--> Python Application Server
                       |
                  Server Resources

StreamX architecture:

    Python Source Code
            |
    StreamX Compiler
            |
    JavaScript + Static Assets
            |
       User Browser
            |
    Local CPU and Memory
            |
    Optional Backend API

StreamX does not eliminate the need for backend services.
Authentication, databases, sensitive operations and protected
business logic should remain on trusted backend servers.

## Hybrid Python Runtime

StreamX v0.6.0 includes a hybrid execution
architecture combining Transcrypt and Brython.

- Conditional Python runtime initialization
- Automatic discovery of compatible installed Python packages
- Dependency resolution and source bundling
- JavaScript and Python object interoperability
- Selected Python standard library support
- Static deployment of hybrid applications

Compatible Python packages can be used through normal
Python imports without requiring a dedicated JavaScript
implementation for each package.

Package and language compatibility remains partial.

See [Hybrid Runtime Documentation](docs/HYBRID_RUNTIME.md)
for examples, architecture and limitations.

## What's New in v0.6.0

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

See the [changelog](CHANGELOG.md) for previous releases.

## Key Features

- Familiar Streamlit-style Python syntax
- Python-to-JavaScript compilation
- Browser-side application execution
- Lightweight JavaScript rendering architecture
- Interactive widgets and UI components
- Session state and widget callbacks
- Multipage applications and navigation
- Browser-based persistent storage
- HTTP requests and backend integration
- WebSocket and streaming capabilities
- Charts and interactive data presentation
- Dialogs, forms and fragments
- Development server with hot reload
- Standalone static production builds
- Root and subdirectory deployment support
- Light and dark theme support

## Installation

Install StreamX directly from PyPI:

```bash
pip install streamx-ui
```

Verify your installation:

```bash
streamx --version
```

### Alternative: Install from GitHub

```bash
pip install https://github.com/tanmaysakhuja0716/StreamX/releases/download/v0.6.0/streamx_ui-0.6.0-py3-none-any.whl
```

- [PyPI Package](https://pypi.org/project/streamx-ui/)
- [GitHub Releases](https://github.com/tanmaysakhuja0716/StreamX/releases)

## Quick Start

Create an app.py file:

```python
import streamx as st

st.title("Hello StreamX")

name = st.text_input("Enter your name")

if name:
    st.success("Welcome " + name)

if "count" not in st.session_state:
    st.session_state.count = 0

if st.button("Increment"):
    st.session_state.count += 1

st.metric("Counter", st.session_state.count)
```

Run the application:

    streamx run app.py

The development server uses port 8765 by default and
automatically opens the application in your browser.

## CLI Commands

    streamx --version

    streamx run app.py

    streamx run app.py --port 9000

    streamx run app.py --no-browser

    streamx run app.py --debug

    streamx build app.py

    streamx build app.py --output production

    streamx build app.py --output production --base-path /myapp/

## Backend Integration

StreamX can communicate with independent backend services
through supported HTTP request APIs.

```python
import streamx as st
import requests

st.title("Backend Integration")

if st.button("Fetch Users"):
    response = requests.get(
        "http://localhost:9012/users"
    )

    if response.status_code == 200:
        st.dataframe(response.json())
```

This allows developers to separate frontend execution from
backend services such as FastAPI, databases and authentication.

Backend APIs must provide appropriate CORS configuration,
authentication and authorization.

## Production Deployment

Generate a standalone website:

    streamx build app.py --output production

Preview with SPA routing support:

    npx --yes serve@14.2.4 -s production -l 8765

The generated application can execute supported frontend
logic without a persistent StreamX development server.

Production hosting must support appropriate routing fallback
for multipage applications.

Root deployment configuration files are generated for
Netlify-style redirects and Vercel rewrites.

Actual cloud-hosting compatibility remains to be verified.

## StreamX and Streamlit

StreamX is inspired by Streamlit's developer-friendly syntax,
but follows a different execution architecture.

| Feature | Streamlit | StreamX |
|---|---|---|
| Application syntax | Python | Python |
| Application execution | Python server | Browser JavaScript |
| Frontend interaction logic | Server-driven | Client-side |
| Persistent Python UI server | Required | Not required in production |
| Native Python ecosystem | Broad | Supported subset |
| Static production builds | Not the standard model | Supported |
| Backend integration | Supported | Supported |

StreamX is an independent project and is not an official
Streamlit product.

It does not aim to provide complete compatibility with
every Streamlit API or the entire Python ecosystem.

## Technology Stack

- Python
- Python AST transformations
- Transcrypt
- Brython (hybrid runtime)
- JavaScript
- HTML and CSS
- Browser APIs
- Pytest
- Playwright

## Project Structure

```text
StreamX/
├── streamx/
│   └── __init__.py
├── streamx_ui/
│   ├── compiler/
│   ├── renderer/
│   ├── cli.py
│   ├── builder.py
│   └── devserver.py
├── examples/
├── tests/
├── docs/
├── LICENSE
├── THIRD_PARTY_NOTICES.md
└── pyproject.toml
```

## Testing and Stability

StreamX 0.5.0 passed 254 automated regression tests.

Testing covers compiler functionality, Python logic,
widgets, runtime behavior, navigation, HTTP requests,
WebSockets, storage and runtime stress scenarios.

Standalone wheel installation, source distribution
installation and local production execution have also
been successfully tested.

These results do not guarantee complete compatibility
or the absence of defects.

## Documentation

- [Reactive execution](docs/REACTIVE_RUNTIME.md)
- [Hybrid Runtime](docs/HYBRID_RUNTIME.md)

- [Getting Started](docs/GETTING_STARTED.md)
- [UI Components](docs/COMPONENTS.md)
- [Python Support](docs/PYTHON_SUPPORT.md)
- [State Management](docs/STATE_MANAGEMENT.md)
- [Backend Integration](docs/BACKEND_INTEGRATION.md)
- [Navigation](docs/NAVIGATION.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Limitations](docs/LIMITATIONS.md)

## Security

Frontend code and browser state are accessible to users.

Never embed database credentials, private API keys,
passwords or protected business logic in frontend code.

Browser-side navigation restrictions are not a substitute
for backend authorization.

## Project Status

Version: 0.6.0

- Core framework implemented
- Local production deployment tested
- Automated regression suite passed
- Standalone package installation tested
- Documentation available
- [Published releases](https://github.com/tanmaysakhuja0716/StreamX/releases)

## Vision

Make Python frontend development simple while allowing
applications to utilize the computing power of the user's
own device.

StreamX aims to bridge Python's developer-friendly syntax
with the client-side execution model of modern web
applications.

## Author

Developed by Tanmay Sakhuja.

## License

Original StreamX framework code is licensed under MIT.

Copyright (c) 2026 Tanmay Sakhuja.

Bundled third-party dependencies retain their respective licenses.

See [LICENSE](LICENSE) and
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).


## Official Website

Explore StreamX, performance benchmarks, documentation,
live interactive playground and example applications.

**[Visit the Official StreamX Website](https://streamx-official.vercel.app)**

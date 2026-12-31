# ViewBolt

[![PyPI](https://img.shields.io/pypi/v/viewbolt-ui)](https://pypi.org/project/viewbolt-ui/)
[![Python](https://img.shields.io/pypi/pyversions/viewbolt-ui)](https://pypi.org/project/viewbolt-ui/)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)


### Build the web in Python.

ViewBolt is a browser-first Python frontend framework. Write widgets and
application logic in Python, then build a static site that runs supported
code in the browser. Connect it to your own API for shared data and authentication.

[Getting started](docs/GETTING_STARTED.md) · [Migrating an existing app](docs/MIGRATION.md)

## Architecture

Traditional server-driven architecture:

    Browser <--> Python Application Server
                       |
                  Server Resources

ViewBolt architecture:

    Python Source Code
            |
    ViewBolt Compiler
            |
    JavaScript + Static Assets
            |
       User Browser
            |
    Local CPU and Memory
            |
    Optional Backend API

ViewBolt does not eliminate the need for backend services.
Authentication, databases, sensitive operations and protected
business logic should remain on trusted backend servers.

## Hybrid Python Runtime

ViewBolt v0.8.0 includes a hybrid execution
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

## What's New in v0.8.0

### StreamX is now ViewBolt

- Install `viewbolt-ui` and use `import viewbolt as ui` in a new app.
- For an existing app, change `import streamx as st` to `import viewbolt as st` to keep all your widget calls.
- Run `viewbolt run app.py` for development or `viewbolt build app.py` for a static build.
- The CLI, compiler, browser runtime, examples and documentation now use ViewBolt.
- Update `STREAMX_` environment variables to `VIEWBOLT_` and `# streamx: full` to `# viewbolt: full`.
- Existing releases remain under their original package name. Rebuild older apps before deploying.

See the [migration guide](docs/MIGRATION.md) for storage and integration details.

See the [changelog](CHANGELOG.md) for previous releases.

## Key Features

- Python APIs for interactive web interfaces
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

Install ViewBolt directly from PyPI:

```bash
pip install viewbolt-ui
```

Verify your installation:

```bash
viewbolt --version
```

### Alternative: Install from GitHub

```bash
pip install https://github.com/tanmaysakhuja0716/ViewBolt/releases/download/v0.8.0/viewbolt_ui-0.8.0-py3-none-any.whl
```

- [PyPI Package](https://pypi.org/project/viewbolt-ui/)
- [GitHub Releases](https://github.com/tanmaysakhuja0716/ViewBolt/releases)

## Quick Start

Create an app.py file:

```python
import viewbolt as ui

ui.title("Hello ViewBolt")

name = ui.text_input("Enter your name")

if name:
    ui.success("Welcome " + name)

if "count" not in ui.session_state:
    ui.session_state.count = 0

if ui.button("Increment"):
    ui.session_state.count += 1

ui.metric("Counter", ui.session_state.count)
```

Run the application:

    viewbolt run app.py

The development server uses port 8765 by default and
automatically opens the application in your browser.

## CLI Commands

    viewbolt --version

    viewbolt run app.py

    viewbolt run app.py --port 9000

    viewbolt run app.py --no-browser

    viewbolt run app.py --debug

    viewbolt build app.py

    viewbolt build app.py --output production

    viewbolt build app.py --output production --base-path /myapp/

## Backend Integration

ViewBolt can communicate with independent backend services
through supported HTTP request APIs.

```python
import viewbolt as st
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

    viewbolt build app.py --output production

Preview with SPA routing support:

    npx --yes serve@14.2.4 -s production -l 8765

The generated application can execute supported frontend
logic without a persistent ViewBolt development server.

Production hosting must support appropriate routing fallback
for multipage applications.

Root deployment configuration files are generated for
Netlify-style redirects and Vercel rewrites.

Actual cloud-hosting compatibility remains to be verified.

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
ViewBolt/
├── viewbolt/
│   └── __init__.py
├── viewbolt_ui/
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

Version: 0.8.0

- Core framework implemented
- Local production deployment tested
- Automated regression suite passed
- Standalone package installation tested
- Documentation available
- [Published releases](https://github.com/tanmaysakhuja0716/ViewBolt/releases)

## Vision

Make Python frontend development simple while allowing
applications to utilize the computing power of the user's
own device.

ViewBolt aims to bridge Python's developer-friendly syntax
with the client-side execution model of modern web
applications.

## Author

Developed by Tanmay Sakhuja.

## License

Original ViewBolt framework code is licensed under MIT.

Copyright (c) 2026 Tanmay Sakhuja.

Bundled third-party dependencies retain their respective licenses.

See [LICENSE](LICENSE) and
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

# Getting Started with ViewBolt

ViewBolt allows developers to write interactive frontend
applications in Python while executing supported application
logic directly in the browser.

## Requirements

- Python 3.9 or newer
- A modern web browser
- ViewBolt installation

Development and installation testing has been performed
using Python 3.13.

Node.js is optional and can be used for previewing
production builds with SPA routing.

## Installation

Install the latest published ViewBolt release from PyPI.

    python -m pip install viewbolt-ui

Upgrade an existing installation.

    python -m pip install --upgrade viewbolt-ui

Alternatively, install from a local source checkout.

    python -m pip install .

## Hybrid Runtime

Hybrid runtime functionality is available in ViewBolt 0.8.0.

Install compatible Python packages in your build environment.

See [Hybrid Runtime](HYBRID_RUNTIME.md).

## Your First Application

Create app.py:

```python
import viewbolt as st

st.set_page_config(
    page_title="My Application",
    layout="wide"
)

st.title("Hello ViewBolt")

name = st.text_input("Enter your name")

if name:
    st.success("Welcome " + name)
```

## Start Development

    viewbolt run app.py

Default address:

    http://localhost:8765

The browser opens automatically.

To disable automatic browser opening:

    viewbolt run app.py --no-browser

To enable diagnostics:

    viewbolt run app.py --debug

To change the port:

    viewbolt run app.py --port 9000

## Development Workflow

1. Write your application in Python.
2. Start the ViewBolt development server.
3. Modify and save your Python source.
4. ViewBolt recompiles the application.
5. Preview the updated application in the browser.

## How Execution Works

ViewBolt compiles supported Python code into JavaScript.

The browser executes frontend logic, handles widget
interactions and manages application state using the
computing resources of the user's device.

Application compilation occurs during development
or build time.

Applications requiring compatible additional Python
modules can use the hybrid runtime powered by Brython.

ViewBolt selects the required execution path based
on supported application imports.

A persistent Python UI execution server is not required
for the generated production application.

## Generate a Production Build

    viewbolt build app.py --output production

Preview:

    npx --yes serve@14.2.4 -s production -l 8765

The production output contains the compiled application
and its frontend assets.

## Next Steps

- [UI Components](COMPONENTS.md)
- [Python Support](PYTHON_SUPPORT.md)
- [Hybrid Runtime](HYBRID_RUNTIME.md)
- [State Management](STATE_MANAGEMENT.md)
- [Backend Integration](BACKEND_INTEGRATION.md)
- [Production Deployment](DEPLOYMENT.md)

## Reactive execution

See [reactive execution](REACTIVE_RUNTIME.md) for automatic mode selection, HTTP examples and fallback rules.

See the [release notes](RELEASE_NOTES.md).

[Upgrade an existing app](MIGRATION.md)

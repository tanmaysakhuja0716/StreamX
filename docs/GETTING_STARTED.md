# Getting Started with StreamX

StreamX allows developers to write interactive frontend
applications in Python while executing supported application
logic directly in the browser.

## Requirements

- Python
- A modern web browser
- StreamX installation

Development and installation testing has been performed
using Python 3.13.

Node.js is optional and can be used for previewing
production builds with SPA routing.

## Installation

Install from a locally generated wheel:

    python -m pip install streamx-0.1.0-py3-none-any.whl

Alternatively, install from the source repository:

    python -m pip install .

## Your First Application

Create app.py:

```python
import streamlit as st

st.set_page_config(
    page_title="My Application",
    layout="wide"
)

st.title("Hello StreamX")

name = st.text_input("Enter your name")

if name:
    st.success("Welcome " + name)
```

## Start Development

    streamx run app.py

Default address:

    http://localhost:8765

The browser opens automatically.

To disable automatic browser opening:

    streamx run app.py --no-browser

To enable diagnostics:

    streamx run app.py --debug

To change the port:

    streamx run app.py --port 9000

## Development Workflow

1. Write your application in Python.
2. Start the StreamX development server.
3. Modify and save your Python source.
4. StreamX recompiles the application.
5. Preview the updated application in the browser.

## How Execution Works

StreamX compiles supported Python code into JavaScript.

The browser executes frontend logic, handles widget
interactions and manages application state using the
computing resources of the user's device.

Python compilation occurs during development or build time.

A persistent Python UI execution server is not required
for the generated production application.

## Generate a Production Build

    streamx build app.py --output production

Preview:

    npx --yes serve@14.2.4 -s production -l 8765

The production output contains the compiled application
and its frontend assets.

## Next Steps

- [UI Components](COMPONENTS.md)
- [Python Support](PYTHON_SUPPORT.md)
- [State Management](STATE_MANAGEMENT.md)
- [Backend Integration](BACKEND_INTEGRATION.md)
- [Production Deployment](DEPLOYMENT.md)

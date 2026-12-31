ViewBolt integrated Python -> JavaScript run

This version keeps the existing renderer/components and registry. It adds:
- tuple unpacking for assignments such as: col1, col2 = st.columns(2)
- with col1 / with col2 context support
- adapter column containers using the existing columns.js renderer
- devserver compilation to renderer/python_app.js (instead of ui.json)
- a combined examples/app.py demo using title/caption/divider/subheader/write/success/info,
  variables, if/else, for, while, functions, and columns.

Run from the ViewBolt folder:
    python devserver.py

Then open:
    http://localhost:8000

Edit examples/app.py and save. The devserver watches the file and recompiles it.

Current supported with syntax is one context per with statement, e.g.:
    with col1:
        st.write("Hello")

The project remains a custom Python subset compiler, not full CPython/Streamlit.

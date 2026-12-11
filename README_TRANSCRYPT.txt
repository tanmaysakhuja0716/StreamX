Run python devserver.py with Transcrypt 3.9.5 installed. Open http://localhost:8000.
Edit examples/app.py as before. Refresh browser after successful rebuild.
New compiler/browser_transcrypt.py replaces the active manual compiler path.
Existing UI components and registry are unchanged. Adapter button reset now waits for async reruns.
Old compiler files retained. Generated builds accumulate under renderer/transcrypt_builds; remove them when server is stopped if needed.
This is an initial integration: full Streamlit API, keyword argument forwarding, with contexts, and CPython-only libraries (including requests) are not guaranteed. Browser network calls require a browser-compatible bridge.
Python and JS syntax checked; actual Transcrypt compilation/browser execution not verified because Transcrypt is unavailable in the build environment.

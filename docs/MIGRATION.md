# Moving from StreamX to ViewBolt

ViewBolt continues the same project starting with version 0.8.0. The package
on PyPI has a new name. Upgrading `streamx-ui` alone will keep you on the old package.

## Install and run

```sh
python -m pip install --upgrade viewbolt-ui
viewbolt --version
viewbolt run app.py
```

A minimal `app.py` looks like this.

```python
import viewbolt as ui

ui.title("Hello ViewBolt")
units = ui.slider("Units", 1, 10, 2)
ui.write("Total", units * 100)
```

## Update existing apps

| Before | After |
|---|---|
| `streamx-ui` in dependencies | `viewbolt-ui` |
| `import streamx as st` | `import viewbolt as st` |
| `streamx run app.py` | `viewbolt run app.py` |
| `streamx build app.py` | `viewbolt build app.py` |
| `# streamx: full` | `# viewbolt: full` |
| `STREAMX_ADVANCED` | `VIEWBOLT_ADVANCED` |
| `window.__streamx_reactive` | `window.__viewbolt_reactive` |

Update all local modules, scripts and CI commands. Keep the existing alias if you
want to leave widget calls unchanged. Rebuild into a fresh directory and deploy
the whole build together. Reload open tabs to load the new runtime.

Review custom CSS selectors, browser diagnostics and storage keys that use
the old prefix. Browser data under old framework keys is not copied. Export
important app data before switching. The old distribution and static builds
remain available separately.

For a Git checkout pointing at the old GitHub URL, update its remote after the rename.

```sh
git remote set-url origin https://github.com/tanmaysakhuja0716/ViewBolt.git
```

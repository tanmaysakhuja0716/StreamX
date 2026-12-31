# ViewBolt Hybrid Runtime

The hybrid runtime extends ViewBolt's Python compatibility
through a combination of Transcrypt and Brython.

ViewBolt 0.8.1 includes the hybrid Python runtime.

## Architecture

ViewBolt uses two complementary execution mechanisms.

| Runtime | Responsibility |
|---|---|
| Transcrypt | Application compilation and JavaScript execution |
| Brython | Compatible Python modules and third-party packages |
| ViewBolt Bridge | Communication between both runtimes |
| ViewBolt Renderer | Browser UI and widget management |

The application runs on the user's device using browser
CPU and memory resources.

## Conditional Runtime Loading

ViewBolt analyzes application imports during compilation.

Applications that only require supported JavaScript
implementations can execute without initializing Brython.

When compatible hybrid dependencies are detected,
ViewBolt prepares the additional Python runtime and
required modules.

## Automatic Package Discovery

ViewBolt can discover installed Python distributions,
resolve supported dependencies and bundle compatible
Python sources for browser execution.

Install application dependencies in the build environment.

```bash
python -m pip install humanize roman webcolors
```

Create an app.py file.

```python
import viewbolt as st
import humanize
import roman
import webcolors

st.title("Python Package Example")

st.write(humanize.intcomma(1234567))
st.write(roman.toRoman(2026))
st.write(webcolors.name_to_hex("red"))
```

Run the application.

```bash
viewbolt run app.py
```

Expected output

```text
1,234,567
MMXXVI
#ff0000
```

## Python Object Bridge

The bridge provides support for selected Python
operations across both execution environments.

- Function and method calls
- Positional and keyword arguments
- Object references
- Attribute access
- Item access and assignment
- Mutable argument synchronization
- Object iteration
- Selected arithmetic and comparison operations
- Exception reporting
- Cache integration

Compatibility depends on the operation and object type.

## Tested Examples

The following modules and packages have been exercised
with selected application examples during development.

| Module | Tested functionality |
|---|---|
| decimal | Decimal arithmetic |
| fractions | Fraction calculations |
| heapq | Heap operations |
| textwrap | Text wrapping |
| humanize | Number and file size formatting |
| roman | Roman numeral conversion |
| webcolors | Color conversion |
| inflection | Ordinal formatting |
| stringcase | String case conversion |
| slugify | URL slug generation |
| more_itertools | Selected iterable operations |
| bs4 | HTML parsing and element selection |
| soupsieve | Selected CSS selectors |
| phonenumbers | Selected phone number operations |

These examples demonstrate specific functionality.
They do not establish complete package compatibility.

## Production Deployment

```bash
viewbolt build app.py --output dist
```

The generated static application can be served through
a compatible static hosting provider.

Hybrid applications include the additional runtime
and bundled Python dependencies required by the build.

A persistent Python application server is not required
for supported frontend execution.

## Limitations

- Native CPython extensions are unsupported by the
  automatic Python package bundler.
- Pure-Python packages may still use unsupported
  language features or standard library functionality.
- Operating system and process-level APIs are restricted
  by the browser environment.
- Dynamic imports and package resources have partial support.
- Python object behavior may differ across runtimes.
- Additional dependencies increase bundle size and
  initialization time.
- Package compatibility can vary between versions.

## Security

Compiled application code and bundled dependencies
are accessible to users of the deployed application.

Keep credentials, private API keys, authentication logic
and sensitive business operations on trusted servers.

## Third-Party Licenses

Bundled dependencies retain their respective licenses.

Application developers should review redistribution
requirements for the packages included in their builds.

See the project's THIRD_PARTY_NOTICES.md for bundled
runtime information.

## Updates in v0.6.0

### Python Package Compatibility

- Improved automatic submodule import routing.
- Added support for selected package resources accessed through open().
- Improved compatibility with pure-Python third-party libraries.

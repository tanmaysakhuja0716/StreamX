# Python Language and Library Support

ViewBolt uses Python AST transformations and Transcrypt
to compile supported Python application logic into JavaScript.

The hybrid runtime extends compatibility through
Brython for selected Python modules and compatible
third-party packages.

ViewBolt does not provide complete CPython compatibility.

## Python Language Features

Supported and tested scenarios include:

- Variables and assignments
- Arithmetic and logical expressions
- Conditional statements
- For and while loops
- Functions
- Positional and keyword arguments
- Default arguments
- Lists, tuples and dictionaries
- List and dictionary comprehensions
- Basic classes and objects
- Local module imports
- Selected exception handling
- Selected asynchronous transformations
- Starred unpacking in supported assignments

Example:

```python
import viewbolt as st

numbers = [10, 20, 30, 40]

def calculate_total(values):
    return sum(values)

st.write("Total:", calculate_total(numbers))

for number in numbers:
    if number >= 20:
        st.write(number)
```

## Supported Libraries

ViewBolt provides browser-compatible implementations
or bridges for the following libraries:

| Library | Purpose |
|---|---|
| math | Mathematical operations |
| random | Random values |
| json | JSON serialization |
| requests | HTTP communication |
| datetime | Date and time operations |
| re | Regular expressions |
| statistics | Statistical operations |
| numpy | Selected numerical operations |
| pandas | Selected data operations |

These are supported subsets, not complete native
Python library implementations.

## Hybrid Python Libraries

ViewBolt can execute selected Python libraries through
its hybrid Transcrypt and Brython architecture.

| Library | Tested functionality |
|---|---|
| decimal | Decimal arithmetic and precision |
| fractions | Fraction calculations |
| heapq | Heap operations |
| textwrap | Text formatting |
| humanize | Human-readable formatting |
| roman | Roman numeral conversion |
| webcolors | Color conversion |
| inflection | Ordinal formatting |
| stringcase | String case conversion |
| slugify | URL slug generation |
| more_itertools | Selected iterable operations |
| bs4 | HTML parsing |
| soupsieve | CSS selector matching |
| phonenumbers | Selected phone number operations |

Support depends on the operation, package version
and browser runtime compatibility.

## Automatic Package Discovery

ViewBolt can discover compatible installed Python
distributions during compilation.

The package bundler supports selected scenarios involving:

- Pure-Python source packages
- Single-file Python modules
- Package submodules
- Dependency resolution
- Selected package resources
- Selected dynamic imports
- Third-party license collection

Applications can import compatible packages using
standard Python import syntax.

See [Hybrid Runtime](HYBRID_RUNTIME.md).

## Additional Libraries

Libraries outside the tested compatibility list may
work through automatic package discovery.

Compatibility is evaluated during compilation and
runtime and cannot be guaranteed for every package.

Native extensions require separate browser-compatible
implementations or backend execution.

## Backend-Required Libraries

The following libraries are classified as backend-required:

- mysql
- psycopg2
- psycopg
- pymongo
- sqlalchemy
- redis
- sqlite3
- oracledb
- pyodbc
- jwt
- bcrypt
- passlib
- cryptography
- fastapi
- flask
- django
- uvicorn
- gunicorn

Use these in a separate backend service.

## Browser-Restricted Libraries

- subprocess
- pyautogui
- socket
- ctypes
- multiprocessing
- tkinter
- win32api

These require capabilities outside the supported
browser execution environment.

## Unknown Libraries

Installing an arbitrary Python package with pip does
not automatically make it compatible with ViewBolt.

Compatible packages may execute through automatic
hybrid packaging without a dedicated JavaScript
implementation.

Packages requiring unsupported runtime functionality
may fail during compilation or execution.

## Compilation Limitations

Python and JavaScript have different execution models.

Complex metaprogramming, arbitrary native extensions,
advanced asynchronous expressions and unusual language
edge cases may not compile or behave identically.

Keep sensitive operations and unsupported computation
on a backend server.

## Reactive eligibility

An app can compile successfully and use full reruns. Automatic analysis
covers selected comprehensions, generator reductions, scalar helper chains,
loops inside helpers and conditional expressions. See the
[reactive guide](REACTIVE_RUNTIME.md) for examples and fallback behavior.

## Updates in v0.7.0

### Uploaded files and debugging

- Read selected uploads with `st.files.read_text()`, `st.files.read_bytes()` and `st.files.read_csv()`. Supported `with open(upload, ...)` blocks operate on user-selected files.
- Development diagnostics can map supported browser errors back to Python files and line numbers.

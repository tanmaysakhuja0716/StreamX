# Python Language and Library Support

StreamX uses Python AST transformations and Transcrypt
to compile supported Python application logic into JavaScript.

StreamX is not a complete CPython runtime.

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
import streamlit as st

numbers = [10, 20, 30, 40]

def calculate_total(values):
    return sum(values)

st.write("Total:", calculate_total(numbers))

for number in numbers:
    if number >= 20:
        st.write(number)
```

## Supported Libraries

StreamX provides browser-compatible implementations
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

## Planned Libraries

The current library registry identifies these as
planned but not implemented:

- time
- collections
- itertools
- functools
- decimal
- fractions
- uuid
- base64
- sympy
- matplotlib
- plotly
- scipy
- PIL
- bs4
- sklearn

Planned status does not imply a release commitment.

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
not automatically make it compatible with StreamX.

Libraries must have compatible compilation behavior
or an explicitly implemented browser bridge.

## Compilation Limitations

Python and JavaScript have different execution models.

Complex metaprogramming, arbitrary native extensions,
advanced asynchronous expressions and unusual language
edge cases may not compile or behave identically.

Keep sensitive operations and unsupported computation
on a backend server.

import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from viewbolt_ui.compiler.library_validation import validate_application_libraries

groups = {
    "allowed": [
        "math", "random", "json", "requests",
        "datetime", "statistics", "re", "numpy",
        "pandas", "streamlit", "viewbolt"
    ],
    "backend": [
        "mysql.connector", "psycopg2", "psycopg",
        "pymongo", "sqlalchemy", "redis", "sqlite3",
        "oracledb", "pyodbc", "jwt", "bcrypt",
        "passlib", "cryptography", "fastapi",
        "flask", "django", "uvicorn", "gunicorn"
    ],
    "restricted": [
        "subprocess", "pyautogui", "socket",
        "ctypes", "multiprocessing", "tkinter",
        "win32api"
    ],
    "planned": [
        "scipy", "sympy", "matplotlib",
        "plotly", "collections", "itertools"
    ],
    "unknown": [
        "unknown_library_xyz"
    ]
}

cases = []

for expected, modules in groups.items():
    for module in modules:
        cases.append((f"import {module}", expected))
        cases.append((f"import {module} as lib", expected))

cases.extend([
    ("from math import sqrt", "allowed"),
    ("from random import randint", "allowed"),
    ("from json import dumps, loads", "allowed"),
    ("from requests import get as fetch", "allowed"),
    ("from datetime import date", "allowed"),
    ("from statistics import mean", "allowed"),
    ("from re import findall", "allowed"),
    ("from numpy import array as arr", "allowed"),
    ("from pandas import DataFrame", "allowed"),
    ("from mysql.connector import connect", "backend"),
    ("from jwt import encode", "backend"),
    ("from subprocess import run", "restricted"),
    ("def test():\n    import sqlite3", "backend"),
    ("import math, numpy, pandas", "allowed"),
    ("import math, mysql.connector", "backend"),
    ("import utils", "allowed"),
    ("from utils import add", "allowed"),
    ("import unsafe_utils", "backend")
])

passed = 0
failed = 0

with tempfile.TemporaryDirectory() as directory:
    base = Path(directory)
    entry = base / "app.py"

    (base / "utils.py").write_text(
        "def add(a, b):\n    return a + b\n"
    )

    (base / "unsafe_utils.py").write_text(
        "import mysql.connector\n"
    )

    for source, expected in cases:
        entry.write_text(source + "\n")
        error = ""

        try:
            validate_application_libraries(
                source,
                base,
                entry,
                list(base.rglob("*.py"))
            )
            actual = "allowed"

        except ValueError as exc:
            error = str(exc)
            message = error.lower()

            if "browser restriction" in message:
                actual = "restricted"
            elif "unsupported library" in message:
                actual = "unknown"
            elif "planned" in message:
                actual = "planned"
            elif "backend" in message:
                actual = "backend"
            else:
                actual = "other_error"


        if actual == expected:
            passed += 1
            print(f"PASS | {source!r} | {actual}")
        else:
            failed += 1
            print(f"FAIL | {source!r}")
            print(f"Expected: {expected}")
            print(f"Actual: {actual}")
            print(f"Error: {error}")

print("\n" + "=" * 50)
print("VIEWBOLT MASTER VALIDATION REPORT")
print("=" * 50)
print(f"Total tests : {len(cases)}")
print(f"Passed      : {passed}")
print(f"Failed      : {failed}")
print(f"Score       : {passed / len(cases) * 100:.2f}%")
print("=" * 50)

sys.exit(1 if failed else 0)

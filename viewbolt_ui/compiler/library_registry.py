from .hybrid.packages import PACKAGES
from dataclasses import dataclass


@dataclass(frozen=True)
class LibraryInfo:
    status: str
    bridge: str = ""
    reason: str = ""



LIBRARY_REGISTRY = {
    **{name: LibraryInfo("supported", "brython") for name in PACKAGES},
    "difflib": LibraryInfo("supported", "brython"),
    "bisect": LibraryInfo("supported", "brython"),
    "heapq": LibraryInfo("supported", "brython"),
    "textwrap": LibraryInfo("supported", "brython"),
    "html": LibraryInfo("supported", "brython"),
    "calendar": LibraryInfo("supported", "brython"),
    "operator": LibraryInfo("supported", "brython"),
    "math": LibraryInfo("supported", "math"),
    "random": LibraryInfo("supported", "random"),
    "json": LibraryInfo("supported", "json"),
    "httpx2": LibraryInfo("supported", "httpx2"),
    "requests": LibraryInfo("supported", "requests"),

    "datetime": LibraryInfo("supported", "registry:datetime"),
    "time": LibraryInfo("planned"),
    "re": LibraryInfo("supported", "registry:re"),
    "statistics": LibraryInfo("supported", "registry:statistics"),
    "collections": LibraryInfo("planned"),
    "itertools": LibraryInfo("planned"),
    "functools": LibraryInfo("planned"),
    "decimal": LibraryInfo("supported", "brython"),
    "fractions": LibraryInfo("supported", "brython"),
    "uuid": LibraryInfo("planned"),
    "base64": LibraryInfo("planned"),
    "numpy": LibraryInfo("supported", "registry:numpy"),
    "pandas": LibraryInfo("supported", "registry:pandas"),
    "sympy": LibraryInfo("planned"),
    "matplotlib": LibraryInfo("planned"),
    "plotly": LibraryInfo("planned"),
    "scipy": LibraryInfo("planned"),
    "PIL": LibraryInfo("planned"),
    "bs4": LibraryInfo("planned"),
    "sklearn": LibraryInfo("planned"),

    "mysql": LibraryInfo(
        "backend_required",
        reason="Direct database connections"
    ),
    "psycopg2": LibraryInfo(
        "backend_required",
        reason="Direct database connections"
    ),
    "psycopg": LibraryInfo("backend_required"),
    "pymongo": LibraryInfo("backend_required"),
    "sqlalchemy": LibraryInfo("backend_required"),
    "redis": LibraryInfo("backend_required"),
    "sqlite3": LibraryInfo("backend_required"),
    "oracledb": LibraryInfo("backend_required"),
    "pyodbc": LibraryInfo("backend_required"),

    "jwt": LibraryInfo(
        "backend_required",
        reason="Server-side token signing and verification"
    ),
    "bcrypt": LibraryInfo(
        "backend_required",
        reason="Server-side password handling"
    ),
    "passlib": LibraryInfo("backend_required"),
    "cryptography": LibraryInfo("backend_required"),

    "fastapi": LibraryInfo("backend_required"),
    "flask": LibraryInfo("backend_required"),
    "django": LibraryInfo("backend_required"),
    "uvicorn": LibraryInfo("backend_required"),
    "gunicorn": LibraryInfo("backend_required"),

    "subprocess": LibraryInfo("restricted"),
    "pyautogui": LibraryInfo("restricted"),
    "socket": LibraryInfo("restricted"),
    "ctypes": LibraryInfo("restricted"),
    "multiprocessing": LibraryInfo("restricted"),
    "tkinter": LibraryInfo("restricted"),
    "win32api": LibraryInfo("restricted"),
}


def get_library_info(name):
    if name in LIBRARY_REGISTRY:
        return LIBRARY_REGISTRY[name]

    root = name.split(".")[0]

    return LIBRARY_REGISTRY.get(
        root,
        LibraryInfo("unknown")
    )


def get_library_error(name):
    info = get_library_info(name)

    if info.status == "supported":
        return None

    if info.status == "backend_required":
        return (
            f"ViewBolt Backend Required: '{name}' is not "
            "supported for direct browser execution. "
            "For security or compatibility, execute it "
            "on your backend and communicate using "
            "ViewBolt HTTP or WebSocket APIs."
        )

    if info.status == "restricted":
        return (
            f"ViewBolt Browser Restriction: '{name}' "
            "requires capabilities unavailable in "
            "the browser environment."
        )

    if info.status == "planned":
        return (
            f"ViewBolt Library Pending: '{name}' is planned "
            "but not currently supported in this version "
            "of ViewBolt. Try a compatible alternative "
            "or use a backend service. Error code: SX-301"
        )

    return (
        f"ViewBolt Unsupported Library: '{name}' could not "
        "be resolved by this version of ViewBolt. "
        "Check that the package is installed and compatible "
        "with browser execution. Error code: SX-302"
    )


def get_supported_libraries():
    return sorted(
        name for name, info in LIBRARY_REGISTRY.items()
        if info.status == "supported"
    )


def get_library_statistics():
    result = {}

    for info in LIBRARY_REGISTRY.values():
        result[info.status] = (
            result.get(info.status, 0) + 1
        )

    return result

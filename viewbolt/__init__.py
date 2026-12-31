"""ViewBolt browser-first Python frontend framework."""

from viewbolt_ui import __version__


def __getattr__(name):
    if name.startswith("_"):
        raise AttributeError(name)

    raise AttributeError(
        f"viewbolt.{name} is available in the browser runtime. "
        "Run your application using: viewbolt run app.py"
    )

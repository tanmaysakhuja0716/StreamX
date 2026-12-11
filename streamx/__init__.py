"""StreamX browser-first Python frontend framework."""

from streamx_ui import __version__


def __getattr__(name):
    if name.startswith("_"):
        raise AttributeError(name)

    raise AttributeError(
        f"streamx.{name} is available in the browser runtime. "
        "Run your application using: streamx run app.py"
    )

import re
from viewbolt_ui.compiler.page_discovery import discover_pages
import hashlib
import json
import shutil
import tempfile
import time

from pathlib import Path

from viewbolt_ui.compiler.browser_transcrypt import compile_browser_app
from viewbolt_ui.compiler.diagnostics import validate_python_source


ROOT = Path(__file__).resolve().parent


def build_app(app_file, output="dist", base_path="/"):

    if not re.fullmatch(
        r"/(?:[A-Za-z0-9_-]+/)*",
        base_path
    ):
        raise ValueError(
            "Base path must be / or a path like /myapp/"
        )

    started = time.perf_counter()

    app_file = Path(app_file).resolve()
    output = Path(output).resolve()

    if not app_file.is_file():
        raise FileNotFoundError(app_file)

    if app_file.suffix != ".py":
        raise ValueError("ViewBolt requires a Python file")

    if output == ROOT or output in ROOT.parents:
        raise ValueError("Invalid output directory")

    if output == app_file or output in app_file.parents:
        raise ValueError("Output cannot contain the source application")

    renderer = ROOT / "renderer"

    if output == renderer or renderer in output.parents:
        raise ValueError("Output cannot be inside the renderer")

    if output.exists():
        raise FileExistsError(
            f"Output already exists: {output}. "
            "Choose another directory or remove the old build."
        )

    source = app_file.read_text(encoding="utf-8")

    validate_python_source(source, app_file)
    source = discover_pages(
        source, app_file.parent, app_file
    )

    output.parent.mkdir(parents=True, exist_ok=True)

    print("ViewBolt: Starting production build")

    with tempfile.TemporaryDirectory(
        prefix=".viewbolt_build_",
        dir=output.parent
    ) as workspace:

        staging = Path(workspace) / "site"

        shutil.copytree(
            renderer,
            staging,
            ignore=shutil.ignore_patterns(
                "transcrypt_builds",
                "transcrypt_output",
                "python_app.js",
                "ui.json",
                "hot_reload.js",
                "*.bak",
                "*_backup",
                "*bak",
                "*.py",
                "*.pyc",
                "__pycache__",
                ".DS_Store",
                ".git"
            )
        )

        entry = compile_browser_app(
            source,
            staging,
            base_dir=app_file.parent
        , app_file=app_file)


        # Keep loader.js because engine.js imports it for every app.
        config = (
            staging / Path(entry).parent / "hybrid_config.json"
        )

        if (
            config.is_file()
            and json.loads(
                config.read_text(encoding="utf-8")
            ).get("enabled") is False
        ):
            for asset in (
                "brython.js",
                "brython_stdlib.js",
                "unicode.txt",
                "mutation_sync.js",
                "object_proxy.js",
            ):
                (staging / "hybrid" / asset).unlink(
                    missing_ok=True
                )


        if config.is_file():
            clients = json.loads(config.read_text(encoding="utf-8")).get("http_clients", [])
            for name in ("requests", "httpx2"):
                if name not in clients:
                    (staging / "core" / "ports" / (name + ".js")).unlink(missing_ok=True)

        # VIEWBOLT_SLIM
        import os

        if os.getenv("VIEWBOLT_SLIM") == "1":

            folder = staging / Path(entry).parent

            code = "\n".join(
                f.read_text(encoding="utf-8")
                for f in folder.rglob("*.js")
                if not f.name.startswith("org.transcrypt.")
            )

            code = re.sub(
                r"(?m)^import .*org[.]transcrypt[.]__runtime__.*$",
                "",
                code
            )

            code = re.sub(
                r"(?m)^//# sourceMappingURL=.*$",
                "",
                code
            )

            vendor = staging / "vendor"

            groups = {
                "line_chart bar_chart area_chart scatter_chart plotly_chart":
                    "plotly.min.js",

                "altair_chart vega_lite_chart":
                    "vega.min.js vega-lite.min.js vega-embed.min.js",

                "graphviz_chart":
                    "viz.js",
            }

            if code and not re.search(
                r"getattr|__pragma__|\beval\b", code
            ):
                for names, files in groups.items():

                    if not any(
                        name in code for name in names.split()
                    ):
                        for file in files.split():
                            (vendor / "charts" / file).unlink(
                                missing_ok=True
                            )

                if not re.search(r"\bmap\b|pydeck_chart", code):

                    if (vendor / "leaflet").is_dir():
                        shutil.rmtree(vendor / "leaflet")

        app_id = hashlib.sha256(
            str(app_file).encode("utf-8")
        ).hexdigest()[:32]

        (staging / "python_app.js").write_text(
            "export const entry = "
            + json.dumps(entry)
            + ";\n"
            + "export const appId = "
            + json.dumps(app_id)
            + ";\n",
            encoding="utf-8"
        )

        (staging / "debug_config.js").write_text(
            "export const debug = false;",
            encoding="utf-8"
        )

        index = staging / "index.html"

        html = index.read_text(encoding="utf-8")

        html = html.replace(
            '<base href="/">',
            f'<base href="{base_path}">'
        )

        html = html.replace(
            '<script type="module" src="core/hot_reload.js"></script>',
            ""
        )

        index.write_text(html, encoding="utf-8")

        for pattern in ("*.py", "*.pyc", "*.map", "*.project"):
            for path in staging.rglob(pattern):
                if path.is_file():
                    path.unlink()

        for path in staging.rglob("*.js"):

            text = path.read_text(encoding="utf-8")

            lines = text.splitlines(keepends=True)

            filtered = [
                line for line in lines
                if not line.lstrip().startswith(
                    "//# sourceMappingURL="
                )
            ]

            if filtered != lines:
                path.write_text(
                    "".join(filtered),
                    encoding="utf-8"
                )

        if base_path == "/":
            (staging / "_redirects").write_text(
                "/* /index.html 200\n",
                encoding="utf-8"
            )

            (staging / "vercel.json").write_text(
                json.dumps({
                    "rewrites": [
                        {
                            "source": "/(.*)",
                            "destination": "/index.html"
                        }
                    ]
                }, indent=2),
                encoding="utf-8"
            )

        files = [
            path for path in staging.rglob("*")
            if path.is_file()
        ]

        total_size = sum(
            path.stat().st_size for path in files
        )

        if output.exists():
            raise FileExistsError(output)

        staging.rename(output)

    elapsed = (time.perf_counter() - started) * 1000

    print()
    print("ViewBolt: Production build successful!")
    print(f"Output: {output}")
    print(f"Files: {len(files)}")
    print(f"Size: {total_size / 1024 / 1024:.2f} MB")
    print(f"Build time: {elapsed:.2f} ms")
    print()
    print("Preview using:")
    print(f'python -m http.server 8765 --directory "{output}"')

    return output

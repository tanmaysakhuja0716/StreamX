from viewbolt_ui.compiler.error_reporting import classify_compilation_error
from viewbolt_ui.compiler.page_discovery import discover_pages
from urllib.parse import urlsplit, unquote
import json
from viewbolt_ui.compiler.diagnostics import (
    validate_python_source,
    print_compilation_error
)

DEBUG = False

import hashlib
from viewbolt_ui.compiler.build_cache import python_files

import tempfile
import webbrowser
import os
import shutil
import time
import threading
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

from viewbolt_ui.compiler.browser_transcrypt import compile_browser_app

ROOT = Path(__file__).parent
APP_FILE = ROOT.parent / "examples" / "app.py"
RENDERER = ROOT / "renderer"
OUTPUT_FILE = RENDERER / "python_app.js"


def cleanup_builds(current_build, keep=5):
    directory = RENDERER / "transcrypt_builds"

    if not directory.exists():
        return

    builds = sorted(
        (
            path for path in directory.iterdir()
            if path.is_dir()
            and not path.is_symlink()
            and path.name.startswith("build_")
        ),
        key=lambda path: path.stat().st_mtime_ns,
        reverse=True
    )

    protected = {current_build}

    for path in builds:
        if len(protected) >= keep:
            break
        protected.add(path.name)

    removed = 0

    for path in builds:
        if path.name not in protected:
            try:
                shutil.rmtree(path)
                removed += 1
            except OSError as error:
                print(f"Build cleanup warning: {error}")

    if removed:
        print(f"ViewBolt: Removed {removed} old builds")



COMPILATION_ERROR = None


def publish_compilation_error(error):
    global COMPILATION_ERROR

    COMPILATION_ERROR = classify_compilation_error(error)


def clear_compilation_error():
    global COMPILATION_ERROR

    COMPILATION_ERROR = None


def compile_app():
    source = APP_FILE.read_text(encoding="utf-8")

    validate_python_source(source, APP_FILE)
    source = discover_pages(
        source, APP_FILE.parent, APP_FILE
    )
    from viewbolt_ui.compiler.runtime_locations import SourceLocations
    try:
        entry = compile_browser_app(
            source, RENDERER, base_dir=APP_FILE.parent, app_file=APP_FILE,
            locations=SourceLocations(APP_FILE.parent, debug=DEBUG)
        )
    except Exception:
        # A diagnostic transform must never prevent an otherwise valid build.
        entry = compile_browser_app(source, RENDERER, base_dir=APP_FILE.parent, app_file=APP_FILE)
        print("ViewBolt: Source locations unavailable for this build")
    import hashlib

    app_id = hashlib.sha256(
        str(APP_FILE.resolve()).encode("utf-8")
    ).hexdigest()[:32]

    javascript = (
        "export const entry = " + repr(entry) + ";" + chr(10)
        + "export const appId = " + repr(app_id) + ";" + chr(10)
    )

    temp_file = OUTPUT_FILE.with_suffix(".tmp")
    temp_file.write_text(javascript, encoding="utf-8")
    os.replace(temp_file, OUTPUT_FILE)

    cleanup_builds(Path(entry).parent.name)
    clear_compilation_error()

    print("ViewBolt: Python → JavaScript compilation successful!")


def source_snapshot():
    snapshot = {}

    for path in python_files(APP_FILE.parent):
        try:
            stat = path.stat()

            snapshot[str(path)] = (
                stat.st_mtime_ns,
                stat.st_size
            )
        except FileNotFoundError:
            continue

    return snapshot


def source_content_snapshot():
    snapshot = {}

    for path in python_files(APP_FILE.parent):
        try:
            snapshot[str(path)] = hashlib.sha256(
                path.read_bytes()
            ).hexdigest()
        except FileNotFoundError:
            continue

    return snapshot


def watch_app():
    last_modified = source_snapshot()
    last_content = source_content_snapshot()

    while True:
        time.sleep(0.5)

        try:
            current_modified = source_snapshot()

            if current_modified == last_modified:
                continue

            time.sleep(0.15)

            current_modified = source_snapshot()
            current_content = source_content_snapshot()

            last_modified = current_modified

            if current_content == last_content:
                print("ViewBolt: Source unchanged, compilation skipped")
                continue

            last_content = current_content

            compile_app()

        except FileNotFoundError:
            continue

        except Exception as error:
            publish_compilation_error(error)
            print_compilation_error(error, DEBUG)


class ViewBoltHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(
            *args,
            directory=str(RENDERER),
            **kwargs
        )

    def validate_request_path(self):
        host = self.headers.get("Host", "").lower()
        port = self.server.server_address[1]

        allowed_hosts = {
            f"localhost:{port}",
            f"127.0.0.1:{port}"
        }

        if port == 80:
            allowed_hosts.update({"localhost", "127.0.0.1"})

        if host not in allowed_hosts:
            self.send_error(403, "Invalid host")
            return False

        try:
            pathname = unquote(urlsplit(self.path).path)

            if (
                "\\" in pathname
                or any(ord(char) < 32 for char in pathname)
                or "\x7f" in pathname
            ):
                self.send_error(403, "Invalid request path")
                return False

            parts = [
                part for part in pathname.split("/")
                if part
            ]

            if any(
                part.startswith(".")
                or part.lower().endswith((
                    ".py", ".pyc", ".pyo", ".bak",
                    "_backup", ".map", ".project",
                    ".pem", ".key", ".env", ".tmp"
                ))
                or part.lower() in {
                    "__pycache__", "node_modules"
                }
                for part in parts
            ):
                self.send_error(403, "Restricted resource")
                return False

            root = RENDERER.resolve()
            target = root.joinpath(*parts).resolve()

            if not target.is_relative_to(root):
                self.send_error(403, "Restricted resource")
                return False

            if target.is_file() and target.suffix.lower() not in {
                ".js", ".mjs", ".css", ".html", ".json",
                ".png", ".jpg", ".jpeg", ".gif", ".webp",
                ".svg", ".ico", ".avif", ".woff", ".woff2",
                ".ttf", ".otf", ".mp3", ".mp4", ".webm",
                ".ogg", ".wav", ".m4a", ".wasm", ".txt"
            }:
                self.send_error(403, "Restricted file type")
                return False

        except (ValueError, OSError, RuntimeError):
            self.send_error(400, "Invalid request")
            return False

        return True

    def list_directory(self, path):
        self.send_error(403, "Directory listing disabled")
        return None

    def route_to_entry(self):
        # validate_request_path has already checked this request. Never
        # turn missing renderer assets or reserved resources into SPA HTML.
        raw = urlsplit(self.path).path
        path = unquote(raw)
        parts = path.strip("/").split("/")
        if (not all(parts) or any("." in part for part in parts)
                or "%2f" in raw.lower() or parts[0].startswith("__viewbolt")
                or (RENDERER / parts[0]).exists()):
            return
        self.path = "/index.html"

    def do_HEAD(self):
        if not self.validate_request_path():
            return

        self.route_to_entry()
        super().do_HEAD()

    def end_headers(self):
        self.send_header(
            "X-Content-Type-Options", "nosniff"
        )
        self.send_header(
            "X-Frame-Options", "DENY"
        )
        self.send_header(
            "Referrer-Policy", "strict-origin-when-cross-origin"
        )
        self.send_header(
            "Content-Security-Policy",
            "object-src 'none'; base-uri 'self'; "
            "frame-ancestors 'none'; form-action 'self'"
        )
        self.send_header(
            "Permissions-Policy",
            "camera=(self), microphone=(self), geolocation=(self)"
        )

        self.send_header(
            "Cross-Origin-Resource-Policy", "same-origin"
        )
        pathname = urlsplit(self.path).path

        if pathname.startswith("/transcrypt_builds/"):
            self.send_header(
                "Cache-Control",
                "public, max-age=31536000, immutable"
            )
        elif pathname.endswith((".js", ".css")) and pathname not in (
            "/python_app.js", "/debug_config.js"
        ):
            self.send_header(
                "Cache-Control", "no-cache"
            )
        elif pathname.endswith((".js", ".json", ".html")) or pathname == "/":
            self.send_header(
                "Cache-Control", "no-store"
            )
        super().end_headers()

    def do_GET(self):
        if not self.validate_request_path():
            return

        if self.path == "/__viewbolt_version":
            try:
                version = str(OUTPUT_FILE.stat().st_mtime_ns)
            except FileNotFoundError:
                version = "0"

            body = json.dumps({
                "version": version,
                "error": COMPILATION_ERROR
            }).encode("utf-8")

            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(body)
            return

        self.route_to_entry()
        super().do_GET()

    def do_OPTIONS(self):
        if not self.validate_request_path():
            return

        self.send_response(204)
        self.send_header("Allow", "GET, HEAD, OPTIONS")
        self.end_headers()


def run_server(
    app_file=None,
    port=8765,
    open_browser=True,
    debug=False
):
    global APP_FILE, RENDERER, OUTPUT_FILE, DEBUG

    DEBUG = bool(debug)
    clear_compilation_error()

    if app_file is not None:
        APP_FILE = Path(app_file).resolve()

    if not APP_FILE.is_file():
        raise FileNotFoundError(APP_FILE)

    if APP_FILE.suffix != ".py":
        raise ValueError("ViewBolt requires a Python file")

    with tempfile.TemporaryDirectory(prefix="viewbolt_") as workspace:
        RENDERER = Path(workspace) / "renderer"

        shutil.copytree(
            ROOT / "renderer",
            RENDERER,
            ignore=shutil.ignore_patterns(
                "transcrypt_builds",
                "transcrypt_output",
                "python_app.js",
                "ui.json",
                "*.bak",
                "*_backup",
                "__pycache__",
                ".DS_Store"
            )
        )

        OUTPUT_FILE = RENDERER / "python_app.js"

        (RENDERER / "debug_config.js").write_text(
            "export const debug = " +
            json.dumps(DEBUG) + ";",
            encoding="utf-8"
        )

        if DEBUG:
            print("ViewBolt: Debug mode enabled")

        class ViewBoltHTTPServer(ThreadingHTTPServer):
            request_queue_size = 256

        server = ViewBoltHTTPServer(
            ("127.0.0.1", port),
            ViewBoltHandler
        )

        try:
            try:
                compile_app()

            except Exception as error:
                publish_compilation_error(error)
                print_compilation_error(error, DEBUG)

                app_id = hashlib.sha256(
                    str(APP_FILE.resolve()).encode("utf-8")
                ).hexdigest()[:32]

                fallback = RENDERER / "compile_error.js"

                fallback.write_text(
                    "export function runApp() {}",
                    encoding="utf-8"
                )

                OUTPUT_FILE.write_text(
                    "export const entry = './compile_error.js';"
                    + chr(10)
                    + "export const appId = "
                    + json.dumps(app_id) + ";",
                    encoding="utf-8"
                )

                print("ViewBolt: Waiting for source correction")

            watcher = threading.Thread(
                target=watch_app,
                daemon=True
            )

            watcher.start()

            url = f"http://localhost:{port}"

            print(f"ViewBolt application: {APP_FILE}")
            print(f"ViewBolt running at {url}")

            if open_browser:
                webbrowser.open(url)

            server.serve_forever()

        except KeyboardInterrupt:
            print("\\nViewBolt server stopped.")

        finally:
            server.server_close()


if __name__ == "__main__":
    run_server()

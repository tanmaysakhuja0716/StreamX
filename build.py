import argparse
import json
import shutil
from pathlib import Path

from viewbolt_ui.compiler.browser_transcrypt import compile_browser_app


ROOT = Path(__file__).resolve().parent
RENDERER = ROOT / "viewbolt_ui" / "renderer"
DIST = ROOT / "dist"


def build(app_path):
    app_path = Path(app_path).resolve()

    if not app_path.is_file():
        raise FileNotFoundError(app_path)

    print("Building ViewBolt application...")

    if DIST.exists():
        shutil.rmtree(DIST)

    shutil.copytree(
        RENDERER,
        DIST,
        ignore=shutil.ignore_patterns(
            "transcrypt_builds",
            "python_app.js",
            "ui.json",
            "__pycache__",
            ".DS_Store"
        )
    )

    source = app_path.read_text(encoding="utf-8")

    print("Compiling Python to JavaScript...")

    entry = compile_browser_app(source, DIST)

    (DIST / "python_app.js").write_text(
        f"export const entry = {json.dumps(entry)};\n",
        encoding="utf-8"
    )

    print("Preparing production files...")

    files = [
        file for file in DIST.rglob("*")
        if file.is_file()
    ]

    size = sum(file.stat().st_size for file in files)

    print()
    print("ViewBolt build successful!")
    print(f"Output: {DIST}")
    print(f"Total files: {len(files)}")
    print(f"Build size: {size / 1024 / 1024:.2f} MB")
    print()
    print("Deploy the dist folder to any static hosting service.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()

    parser.add_argument(
        "app",
        nargs="?",
        default=str(ROOT / "examples" / "app.py")
    )

    args = parser.parse_args()

    build(args.app)
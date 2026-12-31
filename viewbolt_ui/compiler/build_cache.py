import hashlib
import os
import shutil
import sys
import tempfile
import time

from pathlib import Path
from importlib.metadata import version

CACHE_ROOT = Path.home() / ".cache" / "viewbolt" / "builds"

MAX_ENTRIES = 30
MAX_BYTES = 200 * 1024 * 1024

IGNORED_DIRECTORIES = {
    "__pycache__",
    ".git",
    ".venv",
    "venv",
    "env",
    "node_modules",
    "site-packages",
    ".idea",
    ".vscode",
    "transcrypt_builds",
    "transcrypt_output"
}


def python_files(directory):
    directory = Path(directory).resolve()

    for root, dirs, files in os.walk(directory):
        dirs[:] = sorted(
            name for name in dirs
            if name not in IGNORED_DIRECTORIES
            and not name.startswith(".")
            and not (Path(root) / name / "pyvenv.cfg").exists()
        )

        for name in sorted(files):
            if name.endswith(".py"):
                yield Path(root) / name


def build_fingerprint(source, base_dir):
    digest = hashlib.sha256()

    def add(value):
        if isinstance(value, str):
            value = value.encode("utf-8")

        digest.update(len(value).to_bytes(8, "big"))
        digest.update(value)

    add("viewbolt-build-cache-v1")
    add(sys.version)
    add(version("transcrypt"))
    add(str(Path(base_dir).resolve()))
    add(source)

    compiler_dir = Path(__file__).resolve().parent

    for path in sorted(python_files(compiler_dir)):
        add(str(path.relative_to(compiler_dir)))
        add(path.read_bytes())

    base_dir = Path(base_dir).resolve()

    for path in sorted(python_files(base_dir)):
        add(str(path.relative_to(base_dir)))
        add(path.read_bytes())

    return digest.hexdigest()


def restore_build(key, output):
    cached = CACHE_ROOT / key

    if not (cached / "viewbolt_entry.js").is_file():
        return False

    try:
        shutil.copytree(cached, output)
        os.utime(cached, None)
        return True

    except OSError:
        shutil.rmtree(output, ignore_errors=True)
        return False


def save_build(key, output):
    CACHE_ROOT.mkdir(parents=True, exist_ok=True)

    destination = CACHE_ROOT / key

    if destination.exists():
        return

    temporary = Path(tempfile.mkdtemp(
        prefix=".pending_",
        dir=CACHE_ROOT
    ))

    try:
        shutil.copytree(
            output,
            temporary,
            dirs_exist_ok=True
        )

        try:
            temporary.rename(destination)
        except OSError:
            if not destination.exists():
                raise

    finally:
        shutil.rmtree(temporary, ignore_errors=True)

    cleanup_cache()


def directory_size(directory):
    return sum(
        path.stat().st_size
        for path in directory.rglob("*")
        if path.is_file()
    )


def cleanup_cache():
    if not CACHE_ROOT.exists():
        return

    entries = sorted(
        (
            path for path in CACHE_ROOT.iterdir()
            if path.is_dir()
            and not path.is_symlink()
            and len(path.name) == 64
            and all(c in "0123456789abcdef" for c in path.name)
        ),
        key=lambda path: path.stat().st_mtime_ns,
        reverse=True
    )

    total = 0

    for index, path in enumerate(entries):
        try:
            size = directory_size(path)

            if index >= MAX_ENTRIES or total + size > MAX_BYTES:
                shutil.rmtree(path)
            else:
                total += size

        except OSError:
            continue

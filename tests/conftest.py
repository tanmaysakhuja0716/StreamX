import subprocess
import time
import urllib.request
from pathlib import Path

import pytest
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
URL = "http://127.0.0.1:8765"


@pytest.fixture(scope="module")
def viewbolt_server(request):

    fixture_name = getattr(
        request.module,
        "VIEWBOLT_FIXTURE",
        "basic"
    )

    app = ROOT / "tests/fixtures" / fixture_name / "app.py"

    process = subprocess.Popen(
        ["viewbolt", "run", str(app), "--port", "8765", "--no-browser"],
        cwd=str(app.parent),
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL
    )

    try:
        for _ in range(120):
            if process.poll() is not None:
                pytest.fail("ViewBolt server exited")

            try:
                with urllib.request.urlopen(URL, timeout=1):
                    break
            except OSError:
                time.sleep(0.5)
        else:
            pytest.fail("ViewBolt server startup timeout")

        yield URL

    finally:
        process.terminate()

        try:
            process.wait(timeout=5)
        except subprocess.TimeoutExpired:
            process.kill()
            process.wait()


@pytest.fixture
def page(viewbolt_server):
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True)
        context = browser.new_context()
        page = context.new_page()

        try:
            page.goto(viewbolt_server)
            yield page
        finally:
            browser.close()

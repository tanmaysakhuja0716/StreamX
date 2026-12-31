import subprocess
import sys
import time
import urllib.request
from pathlib import Path

import pytest
from playwright.sync_api import expect

VIEWBOLT_FIXTURE = "http"


@pytest.fixture(scope="module", autouse=True)
def backend():
    path = (
        Path(__file__).parent
        / "fixtures/http/backend.py"
    )

    process = subprocess.Popen(
        [sys.executable, str(path)],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL
    )

    try:
        for _ in range(60):
            if process.poll() is not None:
                pytest.fail("HTTP backend exited")

            try:
                with urllib.request.urlopen(
                    "http://127.0.0.1:9012/users",
                    timeout=1
                ):
                    break
            except OSError:
                time.sleep(0.2)
        else:
            pytest.fail("HTTP backend startup timeout")

        yield

    finally:
        process.terminate()

        try:
            process.wait(timeout=5)
        except subprocess.TimeoutExpired:
            process.kill()
            process.wait()


def click(page, name):
    page.get_by_role(
        "button", name=name, exact=True
    ).click()


def visible(page, text):
    expect(
        page.get_by_text(text, exact=True)
    ).to_be_visible(timeout=10000)


def test_get(page):
    click(page, "Test GET")
    visible(page, "GET Status: 200")
    visible(page, "Users: 3")


def test_post(page):
    click(page, "Test POST")
    visible(page, "POST Status: 201")
    visible(page, "Created: Tanmay")


def test_put(page):
    click(page, "Test PUT")
    visible(page, "PUT Status: 200")
    visible(page, "Updated: Updated")


def test_delete(page):
    click(page, "Test DELETE")
    visible(page, "DELETE Status: 200")


def test_params(page):
    click(page, "Test Params")
    visible(page, "Search: Tanmay")


def test_headers(page):
    click(page, "Test Headers")
    visible(page, "Auth Status: 200")


def test_http_exception(page):
    click(page, "Test Error")
    visible(page, "HTTP Error Caught")


def test_module_level_http(page):
    visible(page, "Module Users: 3")


def test_imported_module_data(page):
    visible(page, "Module Count: 3")


def test_imported_http_function(page):
    click(page, "Test Imported HTTP")
    visible(page, "Imported Users: 3")


def test_http_session(page):
    click(page, "Test Session")
    visible(page, "Session Status: 200")


def test_http_timeout(page):
    click(page, "Test Timeout")
    visible(page, "Timeout Caught")


def test_http_streaming(page):
    click(page, "Test Streaming")
    visible(page, "Streaming Passed")


def test_prepared_get(page):
    click(page, "Test Prepared GET")
    visible(page, "Prepared path /search?name=Tanmay")
    visible(page, "Prepared GET Tanmay")


def test_prepared_post(page):
    click(page, "Test Prepared POST")
    visible(page, "Prepared POST After")
    visible(page, "Sent method POST")


def test_prepared_auth_and_hooks(page):
    click(page, "Test Prepared Auth")
    visible(page, "Direct 401")
    visible(page, "Session 200")
    visible(page, "Hook passed")
    visible(page, "Edited 401")


def test_sx_http_metadata(page):
    click(page, "HTTP metadata")
    visible(page, "Metadata passed")


def test_sx_http_status(page):
    click(page, "HTTP status")
    visible(page, "Status passed")


def test_sx_http_session_auth(page):
    click(page, "HTTP session auth")
    visible(page, "Auth override passed")


def test_sx_http_session_stream(page):
    click(page, "HTTP session stream")
    visible(page, "Unicode stream passed")


def test_sx_http_charset(page):
    click(page, "HTTP charset")
    visible(page, "Charset passed")


def test_sx_http_binary(page):
    click(page, "HTTP binary")
    visible(page, "Binary passed")


def test_sx_http_size_limit(page):
    click(page, "HTTP size limit")
    visible(page, "Size limit passed")


def test_sx_http_invalid_json(page):
    click(page, "HTTP invalid JSON")
    visible(page, "JSON hierarchy passed")


def test_sx_http_validation(page):
    click(page, "HTTP validation")
    visible(page, "Validation passed")


def test_sx_http_reuse(page):
    click(page, "HTTP reuse")
    visible(page, "Reuse guard passed")


def test_sx_http_hooks(page):
    click(page, "HTTP hooks")
    visible(page, "Hook metadata passed")

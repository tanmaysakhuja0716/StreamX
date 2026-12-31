import subprocess
import sys
import time
import socket
from pathlib import Path

import pytest

VIEWBOLT_FIXTURE = "basic"


@pytest.fixture(scope="module", autouse=True)
def websocket_backend():
    path = (
        Path(__file__).parent
        / "fixtures/websocket/backend.py"
    )

    process = subprocess.Popen(
        [sys.executable, str(path)],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL
    )

    try:
        for _ in range(60):
            if process.poll() is not None:
                pytest.fail("WebSocket backend exited")

            try:
                with socket.create_connection(
                    ("127.0.0.1", 9013),
                    timeout=1
                ):
                    break
            except OSError:
                time.sleep(0.2)
        else:
            pytest.fail("WebSocket backend timeout")

        yield

    finally:
        process.terminate()

        try:
            process.wait(timeout=5)
        except subprocess.TimeoutExpired:
            process.kill()
            process.wait()


@pytest.fixture
def ws(page):
    page.evaluate("""
        async () => {
            const module = await import(
                '/core/websocket.js'
            );

            window.testModule = module;

            window.testSocket = module.createWebSocket(
                'ws://127.0.0.1:9013',
                {key: 'regression-test', max_messages: 3},
                () => {}
            );

            window.testSocket.connect();
        }
    """)

    page.wait_for_function(
        "window.testSocket.is_connected()"
    )

    yield page

    page.evaluate("window.testSocket.dispose()")


def test_connection(ws):
    assert ws.evaluate(
        "window.testSocket.get_status()"
    ) == "connected"


def test_text_message(ws):
    ws.evaluate("window.testSocket.send('Hello ViewBolt')")

    ws.wait_for_function(
        "window.testSocket.get_messages().length === 1"
    )

    assert ws.evaluate(
        "window.testSocket.receive()"
    ) == "Hello ViewBolt"


def test_json_message(ws):
    ws.evaluate("""
        window.testSocket.send({
            name: 'Tanmay',
            count: 10
        })
    """)

    ws.wait_for_function(
        "window.testSocket.get_messages().length === 1"
    )

    result = ws.evaluate(
        "JSON.parse(window.testSocket.receive())"
    )

    assert result == {"name": "Tanmay", "count": 10}


def test_multiple_messages(ws):
    ws.evaluate("""
        () => {
            window.testSocket.send('A');
            window.testSocket.send('B');
            window.testSocket.send('C');
        }
    """)

    ws.wait_for_function(
        "window.testSocket.get_messages().length === 3"
    )

    assert ws.evaluate(
        "window.testSocket.get_messages()"
    ) == ["A", "B", "C"]


def test_binary_message(ws):
    ws.evaluate("""
        window.testSocket.send(
            new Uint8Array([10, 20, 30])
        )
    """)

    ws.wait_for_function(
        "window.testSocket.get_messages().length === 1"
    )

    assert ws.evaluate("""
        Array.from(
            new Uint8Array(window.testSocket.receive())
        )
    """) == [10, 20, 30]


def test_buffer_limit(ws):
    ws.evaluate("""
        () => {
            for (let i = 0; i < 5; i++) {
                window.testSocket.send(String(i));
            }
        }
    """)

    ws.wait_for_function(
        "window.testSocket.get_buffer_stats().dropped === 2"
    )

    assert ws.evaluate(
        "window.testSocket.get_messages()"
    ) == ["2", "3", "4"]


def test_clear_messages(ws):
    ws.evaluate("window.testSocket.send('Clear me')")

    ws.wait_for_function(
        "window.testSocket.get_messages().length === 1"
    )

    ws.evaluate("window.testSocket.clear_messages()")

    stats = ws.evaluate(
        "window.testSocket.get_buffer_stats()"
    )

    assert stats["messages"] == 0
    assert stats["bytes"] == 0


def test_close(ws):
    ws.evaluate("window.testSocket.close()")

    ws.wait_for_function("""
        window.testSocket.get_status() === 'disconnected'
    """)

    assert not ws.evaluate(
        "window.testSocket.is_connected()"
    )


def test_send_after_close(ws):
    ws.evaluate("window.testSocket.close()")

    ws.wait_for_function("""
        window.testSocket.get_status() === 'disconnected'
    """)

    result = ws.evaluate("""
        () => {
            try {
                window.testSocket.send('Invalid');
                return false;
            } catch (error) {
                return true;
            }
        }
    """)

    assert result is True


def test_connection_cleanup(ws):
    ws.evaluate("window.testSocket.dispose()")

    assert ws.evaluate(
        "window.testModule.getWebSocketStats().length"
    ) == 0


def test_unsafe_url(ws):
    result = ws.evaluate("""
        () => {
            try {
                window.testModule.createWebSocket(
                    'javascript:alert(1)',
                    {},
                    () => {}
                );

                return false;
            } catch (error) {
                return true;
            }
        }
    """)

    assert result is True


def test_invalid_buffer_limit(ws):
    result = ws.evaluate("""
        () => {
            try {
                window.testModule.createWebSocket(
                    'ws://127.0.0.1:9013',
                    {
                        key: 'invalid-buffer',
                        max_messages: -1
                    },
                    () => {}
                );

                return false;
            } catch (error) {
                return true;
            }
        }
    """)

    assert result is True

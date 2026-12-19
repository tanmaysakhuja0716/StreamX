"""Loopback mock. No records are stored or deleted."""
import json
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlsplit


class Demo(BaseHTTPRequestHandler):
    def reply(self, code, data):
        payload = json.dumps(data).encode()
        self.send_response(code)
        origin = self.headers.get("Origin")
        if origin in ("http://localhost:8765", "http://127.0.0.1:8765"):
            self.send_header("Access-Control-Allow-Origin", origin)
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)

    def do_OPTIONS(self):
        self.reply(200, {})

    def do_GET(self):
        params = parse_qs(urlsplit(self.path).query)
        qty = int(params.get("qty", ["0"])[0])
        if qty == 3:
            time.sleep(3)
        self.reply(200, {"total": qty * 100})

    def do_POST(self):
        self.rfile.read(int(self.headers.get("Content-Length", "0")))
        self.reply(201 if self.command == "POST" else 200, {"mock": self.command})

    do_PUT = do_PATCH = do_DELETE = do_POST


if __name__ == "__main__":
    print("Local mock on http://127.0.0.1:8877/items")
    ThreadingHTTPServer(("127.0.0.1", 8877), Demo).serve_forever()

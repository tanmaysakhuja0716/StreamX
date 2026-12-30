"""Local echo fixture. This server has no access to application or user data."""
import json
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from time import sleep
from urllib.parse import parse_qs, urlsplit


class Echo(BaseHTTPRequestHandler):
    def headers_for(self, status, kind="application/json", cookie=None):
        self.send_response(status)
        self.send_header("Content-Type", kind)
        self.send_header("Cache-Control", "no-store")
        self.send_header("Access-Control-Allow-Origin", "http://localhost:8765")
        self.send_header("Access-Control-Allow-Credentials", "true")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, X-Example")
        if cookie:
            self.send_header("Set-Cookie", cookie)
        self.end_headers()

    def do_OPTIONS(self):
        self.headers_for(204)

    def do_GET(self):
        target = urlsplit(self.path)
        if target.path == "/lines":
            self.headers_for(200, "text/plain; charset=utf-8")
            for text in ("one", "two", "three"):
                self.wfile.write((text + "\n").encode())
                self.wfile.flush()
                sleep(0.15)
            return
        if target.path == "/start":
            self.headers_for(200, cookie="sx160_demo=yes; HttpOnly; SameSite=Lax; Max-Age=90; Path=/check")
            payload = {"header": self.headers.get("X-Example")}
        elif target.path == "/check":
            found = "sx160_demo=yes" in self.headers.get("Cookie", "").split("; ")
            self.headers_for(200 if found else 401, cookie="sx160_demo=; Max-Age=0; Path=/check")
            payload = {"ok": found}
        elif target.path == "/items":
            try:
                if self.command == "POST":
                    length = int(self.headers.get("Content-Length", "0"))
                    if not 0 < length <= 4096:
                        raise ValueError()
                    qty = int(json.loads(self.rfile.read(length))["qty"])
                else:
                    qty = int(parse_qs(target.query).get("qty", ["1"])[0])
            except (TypeError, ValueError, KeyError):
                self.send_error(400)
                return
            self.headers_for(200)
            payload = {"total": 100 * qty}
        else:
            self.send_error(404)
            return
        self.wfile.write(json.dumps(payload).encode())

    do_POST = do_GET


if __name__ == "__main__":
    print("Local HTTP example on http://localhost:8766")
    ThreadingHTTPServer(("127.0.0.1", 8766), Echo).serve_forever()

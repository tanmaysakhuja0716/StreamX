import time
import json
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse, parse_qs


class Handler(BaseHTTPRequestHandler):

    def send_json(self, status, data):
        body = json.dumps(data).encode()

        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods",
                         "GET, POST, PUT, DELETE, OPTIONS")
        self.send_header("Access-Control-Allow-Headers",
                         "Content-Type, Authorization")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def read_json(self):
        size = int(self.headers.get("Content-Length", 0))
        return json.loads(self.rfile.read(size))

    def do_OPTIONS(self):
        self.send_json(200, {})

    def do_GET(self):
        url = urlparse(self.path)

        if url.path == "/users":
            self.send_json(200, [
                {"id": 1, "name": "A"},
                {"id": 2, "name": "B"},
                {"id": 3, "name": "C"}
            ])

        elif url.path == "/slow":
            time.sleep(2)
            try:
                self.send_json(200, {"success": True})
            except (BrokenPipeError, ConnectionResetError):
                pass

        elif url.path == "/search":
            params = parse_qs(url.query)
            self.send_json(200, {
                "name": params.get("name", [""])[0]
            })

        elif url.path == "/auth":
            valid = (
                self.headers.get("Authorization")
                == "Bearer test-token"
            )
            self.send_json(200 if valid else 401, {
                "authenticated": valid
            })

        else:
            self.send_json(404, {"error": "Not found"})

    def do_POST(self):
        self.send_json(201, self.read_json())

    def do_PUT(self):
        self.send_json(200, self.read_json())

    def do_DELETE(self):
        self.send_json(200, {"deleted": True})


if __name__ == "__main__":
    ThreadingHTTPServer(
        ("127.0.0.1", 9012), Handler
    ).serve_forever()

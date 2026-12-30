"""Loopback-only demonstration of server-side overlap. No third-party dependencies."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from threading import Lock
from time import monotonic, sleep
from urllib.parse import urlsplit

lock = Lock()
groups = {}


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        parts = urlsplit(self.path).path.strip("/").split("/")
        if (len(parts) != 2 or parts[0] not in {"serial", "group"}
                or parts[1] not in {"profile", "orders", "alerts"}):
            self.send_error(404)
            return
        mode, label = parts
        with lock:
            group = groups.setdefault(mode, dict(start=monotonic(), active=0, peak=0, done=0))
            group["active"] += 1
            group["peak"] = max(group["peak"], group["active"])
            print(mode, label, "active", group["active"], flush=True)
        sleep(1)
        with lock:
            elapsed = monotonic() - group["start"]
            group["active"] -= 1
            group["done"] += 1
            peak = group["peak"]
            if group["done"] == 3:
                print(f"{mode} | peak {peak} | server span {elapsed:.2f} s", flush=True)
                groups.pop(mode, None)
        body = f"{label} ({elapsed:.2f}s, peak {peak})".encode()
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 8789), Handler) as server:
        print("Demo API on http://127.0.0.1:8789 · Ctrl+C to stop", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass

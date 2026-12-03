"""Local-only demonstration of a server-to-server internal order API."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import hmac
import threading
from urllib.parse import unquote


DEMO_SERVICE_TOKEN = "local-demo-service-token-change-me"
ORDERS = {
    "A104": {"owner_id": "demo-user-1", "status": "shipped"},
    "A407": {"owner_id": "demo-user-2", "status": "delivered"},
}


def make_handler(service_token=DEMO_SERVICE_TOKEN):
    class OrderHandler(BaseHTTPRequestHandler):
        def _send(self, code, payload):
            body = json.dumps(payload).encode("utf-8")
            self.send_response(code)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def do_GET(self):
            if not self.path.startswith("/internal/orders/"):
                self._send(404, {"error": "not_found"})
                return

            supplied = self.headers.get("X-Service-Token", "")
            if not hmac.compare_digest(supplied, service_token):
                self._send(401, {"error": "unauthorized"})
                return

            user_id = self.headers.get("X-Authenticated-User", "")
            order_id = unquote(self.path.rsplit("/", 1)[-1])
            order = ORDERS.get(order_id)

            # Deliberately identical response for nonexistent and non-owned records.
            if order is None or order["owner_id"] != user_id:
                self._send(404, {"error": "order_unavailable"})
                return

            self._send(200, {"order_id": order_id, "status": order["status"]})

        def log_message(self, fmt, *args):
            return

    return OrderHandler


class InternalAPIServer:
    def __init__(self, host="127.0.0.1", port=3001, service_token=DEMO_SERVICE_TOKEN):
        self.server = ThreadingHTTPServer((host, port), make_handler(service_token))
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)

    @property
    def base_url(self):
        host, port = self.server.server_address
        return f"http://{host}:{port}"

    def start(self):
        self.thread.start()
        return self

    def close(self):
        self.server.shutdown()
        self.server.server_close()
        self.thread.join(timeout=2)

import json
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from .execution import ToolResult
from .internal_api import DEMO_SERVICE_TOKEN


class OrderClient:
    def __init__(self, base_url: str, service_token: str = DEMO_SERVICE_TOKEN, timeout=2):
        self.base_url = base_url.rstrip("/")
        self._service_token = service_token
        self.timeout = timeout

    def get_order_status(self, *, arguments, context):
        order_id = arguments["order_id"]
        request = Request(
            f"{self.base_url}/internal/orders/{order_id}",
            headers={
                "X-Service-Token": self._service_token,
                "X-Authenticated-User": context.user_id,
            },
            method="GET",
        )
        try:
            with urlopen(request, timeout=self.timeout) as response:
                payload = json.loads(response.read().decode("utf-8"))
                return ToolResult(ok=True, data=payload)
        except HTTPError as exc:
            if exc.code in (401, 404):
                return ToolResult(
                    ok=False,
                    error_code="order_unavailable",
                    message="This order is unavailable.",
                )
            return ToolResult(ok=False, error_code="upstream_error",
                              message="The order service is unavailable.")
        except (URLError, TimeoutError, ValueError):
            return ToolResult(ok=False, error_code="upstream_error",
                              message="The order service is unavailable.")

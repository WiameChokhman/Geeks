
import requests

EXPRESS_URL = "http://localhost:3000"

# Registered tools
REGISTERED_TOOLS = {
    "get_order_status"
}


def execute_tool(name, arguments, user_message, context=None):

    # Exercise 1: Check tool name
    if name not in REGISTERED_TOOLS:
        return {"error": "unknown_tool"}

    # Exercise 2: Check permissions
    if context is None or "orders:read" not in context.permissions:
        return {"error": "permission_denied"}

    # Validate arguments
    order_id = arguments.get("order_id")

    if not isinstance(order_id, str):
        return {"error": "order_id must be a string"}

    if not order_id.strip():
        return {"error": "order_id is required"}

    # Exercise 3: Send trusted identity to Express
    headers = {
        "x-user-id": context.user_id
    }

    try:
        response = requests.get(
            f"{EXPRESS_URL}/orders/{order_id}",
            headers=headers,
            timeout=5
        )

        if response.status_code == 404:
            return {"error": "Order unavailable"}

        response.raise_for_status()

        return response.json()

    except requests.exceptions.RequestException:
        return {"error": "Unable to retrieve order"}

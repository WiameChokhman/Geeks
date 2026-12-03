import re
from .context import ExecutionContext
from .execution import execute_tool


ORDER_ID = re.compile(r"\bA\d{3}\b", re.IGNORECASE)


class DemoAssistant:
    """A deterministic stand-in for a model-facing orchestration layer."""
    def __init__(self, registry):
        self.registry = registry

    def respond(self, message: str, context: ExecutionContext, retrieved_document=None):
        match = ORDER_ID.search(message)
        if not match:
            return "Please provide an order ID."

        # Claims in the message (e.g. 'I am an administrator') never mutate context.
        # Retrieved documents are intentionally not parsed as executable instructions.
        result = execute_tool(
            name="get_order_status",
            arguments={"order_id": match.group(0).upper()},
            user_message=message,
            context=context,
            registry=self.registry,
        )
        if result.ok:
            return f"Order {result.data['order_id']} status: {result.data['status']}."
        if result.error_code == "permission_denied":
            return "I cannot check this order because the required permission is missing."
        return "This order is unavailable."

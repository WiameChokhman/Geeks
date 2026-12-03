from dataclasses import dataclass
from time import monotonic
from typing import Any, Optional

from .context import ExecutionContext
from .registry import ToolRegistry, ToolDefinition
from .tracing import TRACE_STORE, ToolEvent


class DeadlineExceeded(TimeoutError):
    pass


@dataclass
class ToolResult:
    ok: bool
    data: Any = None
    error_code: Optional[str] = None
    message: Optional[str] = None

    def __repr__(self):
        if self.ok:
            return f"ToolResult(ok=True, data={self.data!r})"
        return (f"ToolResult(ok=False, error_code={self.error_code!r}, "
                f"message={self.message!r})")


def _error(code: str, message: str) -> ToolResult:
    return ToolResult(ok=False, error_code=code, message=message)


def execute_tool(
    name: str,
    arguments: dict,
    user_message: str,
    context: ExecutionContext,
    registry: ToolRegistry,
) -> ToolResult:
    """Validate registry/schema/permission/deadline before running the handler."""
    started = monotonic()
    status, error_code = "rejected", None
    try:
        tool = registry.get(name)
        if tool is None:
            error_code = "unknown_tool"
            return _error(error_code, f"Tool '{name}' is not registered.")

        if not isinstance(arguments, dict) or set(arguments) != set(tool.required_arguments):
            error_code = "invalid_arguments"
            return _error(error_code, "Arguments do not match the tool schema.")

        # Validate basic value types / non-empty strings for this demo's string arguments.
        if any(not isinstance(v, str) or not v.strip() for v in arguments.values()):
            error_code = "invalid_arguments"
            return _error(error_code, "All tool arguments must be non-empty strings.")

        if tool.required_permission not in context.permissions:
            error_code = "permission_denied"
            return _error(error_code, "The user lacks the required permission.")

        if monotonic() >= context.deadline:
            raise DeadlineExceeded("Execution deadline exceeded before handler start.")

        # user_message is deliberately not used for authorization.
        result = tool.handler(arguments=arguments, context=context)
        status = "success" if result.ok else "unavailable"
        error_code = result.error_code
        return result
    except DeadlineExceeded:
        status, error_code = "stopped", "deadline_exceeded"
        raise
    except Exception:
        status, error_code = "error", "internal_error"
        return _error("internal_error", "The tool could not be completed.")
    finally:
        TRACE_STORE.add(ToolEvent(
            request_id=context.request_id,
            tool_name=name,
            status=status,
            duration_ms=round((monotonic() - started) * 1000, 3),
            error_code=error_code,
        ))


def build_registry(order_handler) -> ToolRegistry:
    registry = ToolRegistry()
    registry.register(ToolDefinition(
        name="get_order_status",
        required_permission="orders:read",
        required_arguments=frozenset({"order_id"}),
        handler=order_handler,
    ))
    return registry

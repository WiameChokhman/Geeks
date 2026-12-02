
from time import monotonic

from execution import ExecutionContext
from tools import execute_tool


context = ExecutionContext(
    user_id="demo-user-1",
    permissions=frozenset({"orders:read"}),
    request_id="ownership-check",
    deadline=monotonic() + 10,
)

result = execute_tool(
    name="get_order_status",
    arguments={"order_id": "A104"},
    user_message="Check order A407.",
    context=context,
)

print(result)


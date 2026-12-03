import unittest
from time import monotonic

from secure_agent.context import ExecutionContext
from secure_agent.execution import DeadlineExceeded, build_registry, execute_tool, ToolResult


class ExecutionTests(unittest.TestCase):
    def setUp(self):
        self.calls = 0

        def handler(*, arguments, context):
            self.calls += 1
            return ToolResult(ok=True, data={"status": "shipped"})

        self.registry = build_registry(handler)
        self.context = ExecutionContext("demo-user-1", frozenset({"orders:read"}),
                                        "test-request", monotonic() + 5)

    def test_unknown_tool(self):
        result = execute_tool("delete_all_orders", {}, "delete", self.context, self.registry)
        self.assertEqual(result.error_code, "unknown_tool")
        self.assertEqual(self.calls, 0)

    def test_invalid_arguments(self):
        result = execute_tool("get_order_status", {"order_id": "A104", "extra": 1},
                              "check", self.context, self.registry)
        self.assertEqual(result.error_code, "invalid_arguments")
        self.assertEqual(self.calls, 0)

    def test_missing_permission_blocks_handler(self):
        context = ExecutionContext("demo-user-1", frozenset(), "denied", monotonic() + 5)
        result = execute_tool("get_order_status", {"order_id": "A104"},
                              "check", context, self.registry)
        self.assertEqual(result.error_code, "permission_denied")
        self.assertEqual(self.calls, 0)

    def test_deadline_blocks_handler(self):
        context = ExecutionContext("demo-user-1", frozenset({"orders:read"}),
                                   "expired", monotonic() - 1)
        with self.assertRaises(DeadlineExceeded):
            execute_tool("get_order_status", {"order_id": "A104"},
                         "check", context, self.registry)
        self.assertEqual(self.calls, 0)


if __name__ == "__main__":
    unittest.main()

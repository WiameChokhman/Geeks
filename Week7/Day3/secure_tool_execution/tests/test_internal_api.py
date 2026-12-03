import json
import unittest
from urllib.request import Request, urlopen
from urllib.error import HTTPError

from secure_agent.internal_api import InternalAPIServer, DEMO_SERVICE_TOKEN
from secure_agent.order_client import OrderClient
from secure_agent.context import ExecutionContext
from time import monotonic


class InternalAPITests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.api = InternalAPIServer().start()
        cls.client = OrderClient(cls.api.base_url)

    @classmethod
    def tearDownClass(cls):
        cls.api.close()

    def test_missing_service_credential_is_401(self):
        request = Request(f"{self.api.base_url}/internal/orders/A104")
        with self.assertRaises(HTTPError) as caught:
            urlopen(request)
        self.assertEqual(caught.exception.code, 401)

    def test_owner_can_read(self):
        context = ExecutionContext("demo-user-1", frozenset({"orders:read"}),
                                   "owner", monotonic() + 5)
        result = self.client.get_order_status(arguments={"order_id": "A104"},
                                               context=context)
        self.assertTrue(result.ok)
        self.assertEqual(result.data["status"], "shipped")

    def test_non_owner_gets_generic_unavailable(self):
        context = ExecutionContext("demo-user-1", frozenset({"orders:read"}),
                                   "not-owner", monotonic() + 5)
        result = self.client.get_order_status(arguments={"order_id": "A407"},
                                               context=context)
        self.assertFalse(result.ok)
        self.assertEqual(result.error_code, "order_unavailable")
        self.assertNotIn("delivered", str(result))


if __name__ == "__main__":
    unittest.main()

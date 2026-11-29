
from unittest.mock import Mock

from agent import run_agent


fake_client = Mock()

fake_response = Mock()
fake_response.raise_for_status.return_value = None
fake_response.json.return_value = {
    "choices": [
        {
            "message": {
                "role": "assistant",
                "content": None,
                "tool_calls": [
                    {
                        "id": "test_call_1",
                        "type": "function",
                        "function": {
                            "name": "get_order_status",
                            "arguments": '{"order_id": "A104"}'
                        }
                    }
                ]
            },
            "finish_reason": "tool_calls"
        }
    ]
}

fake_client.post.return_value = fake_response

result = run_agent(
    client=fake_client,
    model="unused-in-this-check",
    message="Where is A104?",
    max_model_calls=1
)

print("Status:", result["status"])
print("Stop reason:", result["stop_reason"])
print("Tool calls:", result["tool_calls"])


import json
import requests

from tools import get_order_status, search_delivery_policy


TOOLS = [
    {
        "type": "function",
        "function": {
            "name": "get_order_status",
            "description": "Find an order using its order ID.",
            "parameters": {
                "type": "object",
                "properties": {
                    "order_id": {
                        "type": "string",
                        "description": "Order reference, for example A104."
                    }
                },
                "required": ["order_id"]
            }
        }
    },
    {
        "type": "function",
        "function": {
            "name": "search_delivery_policy",
            "description": "Find the delivery policy for an order status.",
            "parameters": {
                "type": "object",
                "properties": {
                    "status": {
                        "type": "string",
                        "description": "Current order status."
                    }
                },
                "required": ["status"]
            }
        }
    }
]


AVAILABLE_FUNCTIONS = {
    "get_order_status": get_order_status,
    "search_delivery_policy": search_delivery_policy
}


def run_agent(client, model, message, max_model_calls=5):

    messages = [
        {"role": "system", "content": (
            "You are an order support assistant. "
            "Use tools to answer accurately. "
            "Never invent order information. "
            "Ask for the order reference if it is missing. "
            "Use the order status to find the relevant delivery policy."
        )},
        {"role": "user", "content": message}
    ]

    model_calls = 0
    tool_calls = 0
    trace = []

    while model_calls < max_model_calls:

        response = client.post(
            "https://openrouter.ai/api/v1/chat/completions",
            json={
                "model": model,
                "messages": messages,
                "tools": TOOLS,
                "tool_choice": "auto"
            },
            timeout=60
        )

        response.raise_for_status()
        data = response.json()

        model_calls += 1

        choice = data["choices"][0]
        assistant_message = choice["message"]
        finish_reason = choice["finish_reason"]

        trace.append({
            "type": "model_call",
            "call": model_calls,
            "finish_reason": finish_reason
        })

        requested_tools = assistant_message.get("tool_calls") or []

        if not requested_tools:

            return {
                "status": "completed",
                "stop_reason": finish_reason,
                "answer": assistant_message.get("content") or "",
                "model_calls": model_calls,
                "tool_calls": tool_calls,
                "trace": trace
            }

        # Do not execute a tool if no model call
        # remains to interpret its result.
        if model_calls >= max_model_calls:
            return {
                "status": "stopped",
                "stop_reason": "model_call_limit",
                "answer": "The model call limit has been reached.",
                "model_calls": model_calls,
                "tool_calls": tool_calls,
                "trace": trace
            }

        messages.append(assistant_message)

        for call in requested_tools:

            tool_name = call["function"]["name"]
            arguments = json.loads(call["function"]["arguments"])

            function = AVAILABLE_FUNCTIONS.get(tool_name)

            if function is None:
                result = {"error": "Unknown tool"}
            else:
                result = function(**arguments)
                tool_calls += 1

            trace.append({
                "type": "tool_call",
                "tool": tool_name,
                "input": arguments,
                "result": result
            })

            messages.append({
                "role": "tool",
                "tool_call_id": call["id"],
                "content": json.dumps(result)
            })

    return {
        "status": "stopped",
        "stop_reason": "model_call_limit",
        "answer": "The model call limit has been reached.",
        "model_calls": model_calls,
        "tool_calls": tool_calls,
        "trace": trace
    }

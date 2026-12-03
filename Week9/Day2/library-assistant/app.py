import json
import os
from typing import Any

from dotenv import load_dotenv
from openai import OpenAI
from pydantic import ValidationError

from schemas import LibraryResponse
from tools import check_availability, find_book

load_dotenv()

FIND_BOOK_TOOL = {
    "type": "function",
    "function": {
        "name": "find_book",
        "description": "Find a library book using its exact title (case-insensitive).",
        "parameters": {
            "type": "object",
            "properties": {"title": {"type": "string"}},
            "required": ["title"],
            "additionalProperties": False,
        },
    },
}

CHECK_AVAILABILITY_TOOL = {
    "type": "function",
    "function": {
        "name": "check_availability",
        "description": "Check how many copies of a known library book are available.",
        "parameters": {
            "type": "object",
            "properties": {"book_id": {"type": "string"}},
            "required": ["book_id"],
            "additionalProperties": False,
        },
    },
}


def create_client() -> OpenAI:
    api_key = os.getenv("NVIDIA_API_KEY")
    if not api_key or api_key == "PASTE_YOUR_NVIDIA_KEY_HERE":
        raise RuntimeError("Configure NVIDIA_API_KEY in your local .env file.")
    return OpenAI(
        base_url=os.getenv("BASE_URL", "https://integrate.api.nvidia.com/v1"),
        api_key=api_key,
        timeout=60.0,
        max_retries=0,
    )


def error_response(title: str, message: str) -> LibraryResponse:
    return LibraryResponse(
        book_title=title or "Unknown",
        book_id=None,
        status="error",
        message=message,
    )


def expected_status(found: dict[str, Any], availability: dict[str, Any] | None):
    if not found.get("found"):
        return "not_found"
    if availability is None:
        return "error"
    return "available" if availability["available_copies"] > 0 else "unavailable"


def validate_semantics(
    result: LibraryResponse,
    found: dict[str, Any],
    availability: dict[str, Any] | None,
) -> LibraryResponse:
    """Check model claims against the actual local tool results."""
    status = expected_status(found, availability)
    if status == "not_found":
        if result.status != "not_found" or result.book_id is not None:
            raise ValueError("Final answer conflicts with the book lookup result.")
        return result

    if status == "error":
        raise ValueError("Availability result is missing for a found book.")

    if (
        result.status != status
        or result.book_id != found["book_id"]
        or result.book_title.casefold() != found["title"].casefold()
    ):
        raise ValueError("Final answer conflicts with the tool results.")
    return result


def parse_one_tool_call(response, expected_name: str) -> tuple[Any, dict]:
    message = response.choices[0].message
    calls = message.tool_calls or []
    if len(calls) != 1:
        raise ValueError(f"Expected exactly one {expected_name} tool call.")
    call = calls[0]
    if call.function.name != expected_name:
        raise ValueError(f"Unexpected tool requested: {call.function.name}")
    try:
        arguments = json.loads(call.function.arguments)
    except (TypeError, json.JSONDecodeError) as exc:
        raise ValueError("Tool arguments are not valid JSON.") from exc
    if not isinstance(arguments, dict):
        raise ValueError("Tool arguments must be a JSON object.")
    return message, arguments


def run_workflow(user_request: str) -> LibraryResponse:
    title_for_error = user_request[:120] or "Unknown"
    try:
        client = create_client()
        model = os.getenv("MODEL", "openai/gpt-oss-20b")
        messages = [
            {
                "role": "system",
                "content": (
                    "You are a library assistant. Use the requested tool only. "
                    "Do not guess book IDs or availability."
                ),
            },
            {"role": "user", "content": user_request},
        ]

        # Stage A: the model may request only find_book.
        lookup_response = client.chat.completions.create(
            model=model,
            messages=messages,
            tools=[FIND_BOOK_TOOL],
            tool_choice={"type": "function", "function": {"name": "find_book"}},
            max_tokens=1024,
            stream=False,
        )
        assistant_message, args = parse_one_tool_call(lookup_response, "find_book")
        if set(args) != {"title"} or not isinstance(args["title"], str) or not args["title"].strip():
            raise ValueError("find_book requires one non-empty string named 'title'.")

        messages.append(assistant_message.model_dump(exclude_none=True))
        found = find_book(args["title"])
        messages.append({
            "role": "tool",
            "tool_call_id": assistant_message.tool_calls[0].id,
            "content": json.dumps(found),
        })

        availability = None
        if found["found"]:
            # Stage B: only the ID returned by Python may be checked.
            availability_response = client.chat.completions.create(
                model=model,
                messages=messages,
                tools=[CHECK_AVAILABILITY_TOOL],
                tool_choice={
                    "type": "function",
                    "function": {"name": "check_availability"},
                },
                max_tokens=1024,
                stream=False,
            )
            availability_message, availability_args = parse_one_tool_call(
                availability_response, "check_availability"
            )
            if (
                set(availability_args) != {"book_id"}
                or not isinstance(availability_args["book_id"], str)
                or availability_args["book_id"] != found["book_id"]
            ):
                raise ValueError("Rejected availability request: book ID does not match lookup.")
            messages.append(availability_message.model_dump(exclude_none=True))
            availability = check_availability(availability_args["book_id"])
            if "error" in availability:
                raise ValueError(availability["error"])
            messages.append({
                "role": "tool",
                "tool_call_id": availability_message.tool_calls[0].id,
                "content": json.dumps(availability),
            })

        # Final request: no tools; enforce the Pydantic response schema.
        messages.append({
            "role": "system",
            "content": (
                "Return the final library result using only the tool results in this "
                "conversation. Use status available when copies > 0, unavailable when "
                "copies = 0, and not_found when found is false. For not_found, book_id "
                "must be null. Include all schema fields."
            ),
        })
        final_response = client.beta.chat.completions.parse(
            model=model,
            messages=messages,
            response_format=LibraryResponse,
            max_tokens=1024,
        )
        final_message = final_response.choices[0].message
        if final_message.refusal:
            raise ValueError("The model refused to provide a final answer.")
        result = final_message.parsed
        if result is None:
            raise ValueError("The model returned no validated structured result.")
        return validate_semantics(result, found, availability)

    except (Exception,) as exc:
        # Never fabricate a successful result when an API, file, tool, or validation fails.
        return error_response(title_for_error, f"Workflow failed: {exc}")


def main() -> None:
    print("=== Library Assistant ===")
    request = input("Ask about a library book: ").strip()
    if not request:
        print("Please enter a request.")
        return
    result = run_workflow(request)
    print("\nValidated result:")
    print(result.model_dump_json(indent=2))


if __name__ == "__main__":
    main()

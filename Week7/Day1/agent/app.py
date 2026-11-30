
import os
import uuid
import requests

from flask import Flask, request, jsonify
from dotenv import load_dotenv

from agent import run_agent
from conversation_store import load_conversations, save_conversations


load_dotenv()

app = Flask(__name__)

API_KEY = os.getenv("OPENROUTER_API_KEY")

if not API_KEY:
    raise ValueError("OPENROUTER_API_KEY is missing in .env")


client = requests.Session()

client.headers.update({
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json"
})

MODEL = "baidu/ernie-5.5-flash-preview:free"


@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json(silent=True)

    # Validate message
    if (
        not data
        or not isinstance(data.get("message"), str)
        or not data["message"].strip()
    ):
        return jsonify({
            "error": "Message is required"
        }), 400

    try:
        # Get or create conversation ID
        conversation_id = data.get("conversation_id")

        if conversation_id is None:
            conversation_id = str(uuid.uuid4())

        # Load saved conversations
        conversations = load_conversations()

        # Restore conversation history
        conversation_history = conversations.get(
            conversation_id, []
        )

        # Run agent with previous messages
        result = run_agent(
            client=client,
            model=MODEL,
            message=data["message"],
            conversation_history=conversation_history
        )

        # Save updated conversation history
        conversations[conversation_id] = result["conversation_history"]
        save_conversations(conversations)

        # Return answer and conversation ID
        return jsonify({
            "conversation_id": conversation_id,
            "answer": result["answer"],
            "status": result["status"],
            "stop_reason": result["stop_reason"],
            "model_calls": result["model_calls"],
            "tool_calls": result["tool_calls"],
            "trace": result["trace"]
        })

    except requests.RequestException as error:
        return jsonify({
            "error": "OpenRouter API request failed",
            "details": str(error)
        }), 502

    except (KeyError, ValueError, TypeError) as error:
        return jsonify({
            "error": "Agent execution failed",
            "details": str(error)
        }), 500


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5001,
        debug=True
    )

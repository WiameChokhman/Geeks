
import os
import requests

from flask import Flask, request, jsonify
from dotenv import load_dotenv

from agent import run_agent

# Load environment variables
load_dotenv()

# Create Flask application
app = Flask(__name__)

# Get OpenRouter API key
API_KEY = os.getenv("OPENROUTER_API_KEY")

if not API_KEY:
    raise ValueError("OPENROUTER_API_KEY is missing in .env")

# Configure OpenRouter client
client = requests.Session()

client.headers.update({
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json"
})

# Free OpenRouter model
MODEL = "baidu/ernie-5.5-flash-preview:free"


# Chat endpoint
@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json(silent=True)

    # Validate user message
    if (
        not data
        or not isinstance(data.get("message"), str)
        or not data["message"].strip()
    ):
        return jsonify({
            "error": "Message is required"
        }), 400

    try:
        # Run AI agent
        result = run_agent(
            client=client,
            model=MODEL,
            message=data["message"]
        )

        return jsonify(result)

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


# Run Flask server
if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5001,
        debug=True
    )


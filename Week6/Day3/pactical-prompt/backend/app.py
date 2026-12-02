
from flask import Flask, request, jsonify
from flask_cors import CORS

from intent import analyze_message

app = Flask(__name__)
CORS(app)


@app.route("/chat", methods=["POST"])
def chat():

    if not request.is_json:
        return jsonify({"error": "Content-Type must be application/json"}), 400

    data = request.get_json()

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid JSON"}), 400

    message = data.get("message")

    if not isinstance(message, str):
        return jsonify({"error": "Message must be a string"}), 400

    if not message.strip():
        return jsonify({"error": "Message is required"}), 400

    result = analyze_message(message)

    return jsonify(result), 200


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5001, debug=True)

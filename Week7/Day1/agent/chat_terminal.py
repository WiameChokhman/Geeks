
import requests
import json
import os

URL = "http://127.0.0.1:5001/chat"
STORE_FILE = "conversations.json"
SESSION_FILE = "last_conversation.json"


def get_last_conversation_id():
    if not os.path.exists(SESSION_FILE):
        return None

    with open(SESSION_FILE, "r", encoding="utf-8") as file:
        data = json.load(file)

    return data.get("conversation_id")


def save_last_conversation_id(conversation_id):
    with open(SESSION_FILE, "w", encoding="utf-8") as file:
        json.dump(
            {"conversation_id": conversation_id},
            file,
            indent=4
        )


conversation_id = get_last_conversation_id()

print("=" * 45)
print("       AI ORDER SUPPORT CHAT")
print("=" * 45)

if conversation_id:
    print("Previous conversation restored!")
else:
    print("New conversation started.")

print("Type 'exit' to quit.\n")


while True:

    message = input("You: ").strip()

    if message.lower() == "exit":
        print("Chat ended.")
        break

    if not message:
        print("Please enter a message.\n")
        continue

    payload = {"message": message}

    if conversation_id:
        payload["conversation_id"] = conversation_id

    try:
        response = requests.post(
            URL,
            json=payload,
            timeout=120
        )

        data = response.json()

        if response.status_code != 200:
            print("Error:", data.get("error"))
            continue

        conversation_id = data["conversation_id"]

        save_last_conversation_id(conversation_id)

        print("\nAssistant:", data["answer"])
        print("\nConversation ID:", conversation_id)
        print("-" * 45, "\n")

    except requests.RequestException as error:
        print("Connection error:", error)



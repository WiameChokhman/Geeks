
import json
import os

CONVERSATIONS_FILE = "conversations.json"


def load_conversations():
    if not os.path.exists(CONVERSATIONS_FILE):
        return {}

    with open(CONVERSATIONS_FILE, "r", encoding="utf-8") as file:
        return json.load(file)


def save_conversations(conversations):
    with open(CONVERSATIONS_FILE, "w", encoding="utf-8") as file:
        json.dump(
            conversations,
            file,
            indent=4,
            ensure_ascii=False
        )


from memory import (
    ConversationNotFound,
    create_conversation,
    init_db,
    load_conversation,
)

init_db()

conversation_id = create_conversation("owner-a")

try:
    load_conversation(conversation_id, "owner-b")
except ConversationNotFound:
    print("Access denied through the ownership query.")

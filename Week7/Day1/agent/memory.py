
import sqlite3
import json
import uuid

DATABASE = "memory.db"


class ConversationNotFound(Exception):
    pass


def init_db():
    with sqlite3.connect(DATABASE) as connection:
        connection.execute("""
            CREATE TABLE IF NOT EXISTS conversations (
                conversation_id TEXT PRIMARY KEY,
                owner_id TEXT NOT NULL,
                history TEXT NOT NULL
            )
        """)


def create_conversation(owner_id):
    conversation_id = str(uuid.uuid4())

    with sqlite3.connect(DATABASE) as connection:
        connection.execute(
            """
            INSERT INTO conversations
            (conversation_id, owner_id, history)
            VALUES (?, ?, ?)
            """,
            (conversation_id, owner_id, json.dumps([]))
        )

    return conversation_id


def load_conversation(conversation_id, owner_id):
    with sqlite3.connect(DATABASE) as connection:
        row = connection.execute(
            """
            SELECT history
            FROM conversations
            WHERE conversation_id = ? AND owner_id = ?
            """,
            (conversation_id, owner_id)
        ).fetchone()

    if row is None:
        raise ConversationNotFound(
            "Conversation not found or access denied."
        )

    return json.loads(row[0])


def save_conversation(conversation_id, owner_id, history):
    with sqlite3.connect(DATABASE) as connection:
        cursor = connection.execute(
            """
            UPDATE conversations
            SET history = ?
            WHERE conversation_id = ? AND owner_id = ?
            """,
            (json.dumps(history), conversation_id, owner_id)
        )

        if cursor.rowcount == 0:
            raise ConversationNotFound(
                "Conversation not found or access denied."
            )

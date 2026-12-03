import json
from pathlib import Path
from typing import Any

BOOKS_FILE = Path(__file__).with_name("books.json")


def _load_books() -> list[dict[str, Any]]:
    try:
        with BOOKS_FILE.open("r", encoding="utf-8") as file:
            data = json.load(file)
    except FileNotFoundError as exc:
        raise RuntimeError(f"Library data file not found: {BOOKS_FILE.name}") from exc
    except json.JSONDecodeError as exc:
        raise RuntimeError("Library data file contains invalid JSON.") from exc

    if not isinstance(data, list):
        raise RuntimeError("Library data must be a JSON list.")
    return data


def find_book(title: str) -> dict[str, Any]:
    """Find a title exactly, ignoring surrounding spaces and capitalization."""
    if not isinstance(title, str) or not title.strip():
        raise ValueError("title must be a non-empty string")

    wanted = title.strip().casefold()
    for book in _load_books():
        if not isinstance(book, dict):
            continue
        candidate = book.get("title")
        if isinstance(candidate, str) and candidate.strip().casefold() == wanted:
            return {
                "found": True,
                "book_id": book.get("book_id"),
                "title": candidate,
            }
    return {"found": False, "book_id": None, "title": title.strip()}


def check_availability(book_id: str) -> dict[str, Any]:
    """Return the available copy count, or a distinct not-found error."""
    if not isinstance(book_id, str) or not book_id.strip():
        raise ValueError("book_id must be a non-empty string")

    for book in _load_books():
        if isinstance(book, dict) and book.get("book_id") == book_id:
            copies = book.get("available_copies")
            if not isinstance(copies, int) or copies < 0:
                raise RuntimeError(f"Invalid available_copies value for {book_id}.")
            return {"book_id": book_id, "available_copies": copies}

    return {"error": f"Book ID not found: {book_id}", "book_id": book_id}

import unittest
from tools import find_book, check_availability


class LibraryToolsTests(unittest.TestCase):
    def test_find_existing_book(self):
        self.assertEqual(
            find_book(" python basics "),
            {"found": True, "book_id": "B001", "title": "Python Basics"},
        )

    def test_find_is_case_insensitive(self):
        self.assertTrue(find_book("PYTHON BASICS")["found"])

    def test_unknown_book(self):
        self.assertEqual(
            find_book("Advanced Robotics"),
            {"found": False, "book_id": None, "title": "Advanced Robotics"},
        )

    def test_available_copies(self):
        self.assertEqual(
            check_availability("B001"),
            {"book_id": "B001", "available_copies": 3},
        )

    def test_zero_copies_is_not_missing(self):
        self.assertEqual(
            check_availability("B002"),
            {"book_id": "B002", "available_copies": 0},
        )

    def test_unknown_id_is_error(self):
        self.assertIn("error", check_availability("NOPE"))


if __name__ == "__main__":
    unittest.main(verbosity=2)

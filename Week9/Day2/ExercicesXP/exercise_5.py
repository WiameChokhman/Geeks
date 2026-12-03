"""
Exercise 5: Prompt Refinement Challenge – Control Style, Structure, and Length
Scenario: Marketing email blurb for PulseOne Mini smartwatch with strict constraints.
"""

INITIAL_PROMPT = """Write a marketing blurb for an email campaign launching our new smartwatch, PulseOne Mini.

Strict Constraints:
- Tone: Friendly, upbeat, and engaging.
- Format: Bullet points only (no intro or outro paragraphs).
- Length: Maximum 50 words total across the entire output.
- Required Content: You must explicitly mention battery life, fitness tracking, and Bluetooth compatibility."""

SIMULATED_OUTPUT = """- Meet PulseOne Mini, your cheerful new daily companion!
- Enjoy multi-day battery life that keeps up with your busiest weeks.
- Crush your goals with real-time fitness tracking right on your wrist.
- Stay effortlessly connected anywhere thanks to seamless Bluetooth compatibility."""

REVISED_STRICT_PROMPT = """Write an email campaign product blurb for the PulseOne Mini smartwatch. Do not exceed 50 words. Output strictly 3 bullet points and nothing else—do not include a title, greeting, or closing line. Use an upbeat, friendly tone, and ensure the 3 bullets explicitly highlight: (1) long battery life, (2) fitness tracking, and (3) seamless Bluetooth compatibility."""


def evaluate_output(text: str, max_words: int = 50):
    words = text.split()
    word_count = len(words)
    required_features = ["battery life", "fitness tracking", "bluetooth compatibility"]
    lower_text = text.lower()
    missing = [feat for feat in required_features if feat not in lower_text]

    return {
        "word_count": word_count,
        "within_limit": word_count <= max_words,
        "all_features_present": len(missing) == 0,
        "missing_features": missing
    }


if __name__ == "__main__":
    print("=== EXERCISE 5: PROMPT REFINEMENT CHALLENGE ===\n")
    print("Simulated Output:\n")
    print(SIMULATED_OUTPUT)
    results = evaluate_output(SIMULATED_OUTPUT)
    print("\nAutomated Constraint Check:", results)
    print("\nStronger Revised Prompt:\n")
    print(REVISED_STRICT_PROMPT)

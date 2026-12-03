"""
Exercise 4: Match Prompt to Purpose
Scenario: E-commerce customer support chatbot prompt template using the Structured style.
"""

SELECTED_STYLE = "Structured"

CHATBOT_PROMPT = """Act as a polite, efficient e-commerce customer support assistant for ShopNova. When a customer asks about a missing, delayed, or damaged order, analyze their message and respond using strictly the following 3-section structure:

1. Acknowledgment & Empathy: One warm sentence apologizing for the inconvenience and confirming you are checking their order.
2. Status & Next Steps: A numbered list (maximum 3 steps) explaining what is happening with their shipment or what action the customer needs to take (e.g., providing an order number).
3. Clear Resolution Timeline: One sentence stating when they will receive an update or refund, followed by an invitation to ask further questions.

Constraints: Keep the entire response under 100 words, avoid technical jargon, and never invent tracking details not provided in the user context."""

MATCHING_FEATURES = [
    "Mandatory Section Headers: Enforces a predictable 3-part skeleton (Acknowledgment, Status & Next Steps, Resolution Timeline).",
    "Bounded List Formatting: Dictates a numbered list capped at 3 steps with a strict 100-word ceiling."
]

JUSTIFICATION = {
    "vs_Exploratory": "Customers with order issues need reliable, immediate answers rather than open-ended brainstorming.",
    "vs_Conversational": "Purely chatty paragraphs can bury critical tracking or refund instructions for mobile readers.",
    "vs_Functional": "Customer-facing support requires a consistent, empathetic layout guiding users step-by-step rather than raw data transformation."
}


def display_exercise_4():
    print(f"=== EXERCISE 4: MATCH PROMPT TO PURPOSE ({SELECTED_STYLE.upper()}) ===\n")
    print("Chatbot Prompt Template:\n")
    print(CHATBOT_PROMPT)
    print("\nKey Matching Features:")
    for feat in MATCHING_FEATURES:
        print(f" - {feat}")
    print("\nJustification:")
    for comp, reason in JUSTIFICATION.items():
        print(f" - {comp}: {reason}")


if __name__ == "__main__":
    display_exercise_4()

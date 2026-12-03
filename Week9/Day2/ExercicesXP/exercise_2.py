"""
Exercise 2: Multi-Part Prompt for Quiz Generation
Scenario: 7th-grade science teacher creating Google Slides quiz content from an article on volcanic eruptions.
"""

VAGUE_PROMPT = "Make a quiz for kids about this article."

MULTI_PART_PROMPT = """Act as an enthusiastic 7th-grade science teacher creating classroom materials for 11-13-year-old students. Based strictly on the attached article about volcanic eruptions, complete the following tasks using a friendly, encouraging tone and simple, age-appropriate vocabulary:

1. Article Summary: Summarize the main ideas of the article in exactly 2 short, easy-to-read bullet points.
2. Knowledge Check Quiz: Create 3 multiple-choice questions based on the summary and article. For each question, provide 3 answer choices: 1 clearly correct answer and 2 plausible distractors. Mark the correct answer at the bottom of the slide.

Output Format: Format the entire output cleanly for Google Slides by dividing it into labeled slides (Slide 1: Title & Summary, Slide 2: Question 1, Slide 3: Question 2, Slide 4: Question 3), keeping text concise with max 15 words per bullet point so it fits cleanly on a presentation slide."""

KEY_IMPROVEMENTS = [
    "Calibrates Reading Level & Tone: Specifying 7th-grade teacher and ages 11-13 prevents overly childish or overly academic language.",
    "Controls Distractor Quality & Scope: Requiring 3 questions with 1 correct answer and 2 plausible distractors ensures balanced comprehension testing.",
    "Enforces Presentation-Ready Layout: Dividing into labeled slides with a 15-word bullet cap prevents walls of prose unsuitable for Google Slides."
]


def display_exercise_2():
    print("=== EXERCISE 2: MULTI-PART PROMPT FOR QUIZ GENERATION ===\n")
    print("Complete Prompt:\n")
    print(MULTI_PART_PROMPT)
    print("\nWhy It Prevents Low-Quality Output:")
    for idx, point in enumerate(KEY_IMPROVEMENTS, 1):
        print(f"   {idx}. {point}")


if __name__ == "__main__":
    display_exercise_2()

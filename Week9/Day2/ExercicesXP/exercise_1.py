"""
Exercise 1: Rewrite and Optimize a Vague Prompt
Scenario: AI Prompt Engineer creating a LinkedIn post promoting FlowNest.
"""

VAGUE_PROMPT = "Write something about productivity tips."

ISSUES = [
    "Missing Product & Brand Context: Fails to mention FlowNest or its value proposition.",
    "Undefined Target Audience: Does not specify who the tips are for (e.g., remote professionals).",
    "No Platform or Engagement Optimization: Ignores LinkedIn best practices (hook, scannable format, CTA)."
]

OPTIMIZED_PROMPT = """Role: Act as a senior B2B SaaS growth marketer specializing in high-converting LinkedIn content for productivity startups.

Instruction: Write a LinkedIn post promoting FlowNest, our new focus and deep-work app. Give 3 actionable productivity tips for overwhelmed remote professionals, naturally showing how FlowNest helps execute each tip. Include an attention-grabbing opening hook and end with a clear call to action inviting readers to try the free beta.

Format, Tone & Length Constraints: Use an encouraging, modern, and practical tone. Format the 3 tips as short, scannable bullet points with bold lead-ins. Keep the entire post under 1,000 characters and include 3 relevant hashtags at the end.

Reusability: Save and apply this exact structure, tone, and formatting template whenever we promote FlowNest features or productivity tools on LinkedIn."""


def display_exercise_1():
    print("=== EXERCISE 1: REWRITE & OPTIMIZE A VAGUE PROMPT ===\n")
    print("1. Issues with Vague Prompt:")
    for idx, issue in enumerate(ISSUES, 1):
        print(f"   {idx}. {issue}")
    print("\n2. Optimized Reusable Prompt:\n")
    print(OPTIMIZED_PROMPT)


if __name__ == "__main__":
    display_exercise_1()

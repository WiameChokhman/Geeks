"""
Exercise 3: Add Context, Get Better Results
Scenario: Intern preparing a 3-minute monthly finance update summary for non-technical executives.
"""

VAGUE_PROMPT = "Summarize this report."

CONTEXT_ANALYSIS = [
    {"context_type": "Role", "missing": True, "addition": "Senior financial analyst preparing a monthly business review."},
    {"context_type": "Audience", "missing": True, "addition": "Non-technical executive leadership team."},
    {"context_type": "Purpose", "missing": True, "addition": "Deliver a 3-minute spoken briefing for a monthly finance update."},
    {"context_type": "Input Source", "missing": True, "addition": "Attached monthly financial report (revenue, expenses, variance metrics)."},
    {"context_type": "Format/Style", "missing": True, "addition": "Executive bullet points with bold metrics."},
    {"context_type": "Constraints", "missing": True, "addition": "3 key takeaways, max 300 words total, cite exact figures and percentages."}
]

CONTEXT_RICH_PROMPT = """Role: Act as a senior financial analyst preparing a monthly business review.
Audience & Purpose: Create a 3-minute executive briefing for a non-technical leadership team based on the attached monthly financial report.
Format & Constraints: Summarize the report into exactly 3 key takeaways covering revenue performance, cost variances, and cash flow. Support every takeaway with exact dollar figures and percentage changes from the text. Format each point with a bold headline and 2 concise bullet points, keeping the total length under 300 words so it can be presented within 3 minutes."""


def display_exercise_3():
    print("=== EXERCISE 3: ADD CONTEXT, GET BETTER RESULTS ===\n")
    print(f"{'Context Type':<15} | {'Missing?':<8} | {'What Should Be Added?'}")
    print("-" * 85)
    for row in CONTEXT_ANALYSIS:
        status = "Yes" if row["missing"] else "No"
        print(f"{row['context_type']:<15} | {status:<8} | {row['addition']}")
    print("\nRewritten Prompt:\n")
    print(CONTEXT_RICH_PROMPT)


if __name__ == "__main__":
    display_exercise_3()

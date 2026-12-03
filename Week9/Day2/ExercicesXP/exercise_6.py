"""
Exercise 6: Hallucination Spotting and Mitigation
Scenario: Summarizing a peer-reviewed article on climate change and marine biodiversity without fabricated claims.
"""

HALLUCINATED_CLAIM = "Over 50% of marine species are projected to go extinct by 2050."

GROUNDING_PROMPT = """Act as a scientific research summarizer. Summarize the attached peer-reviewed article on climate change and marine biodiversity. You must base your summary exclusively on the facts, statistics, and findings explicitly written in the provided text. Do not use outside training knowledge, extrapolate trends, or infer unstated projections."""

VERIFICATION_PROMPT = """Act as a meticulous scientific editor summarizing the attached peer-reviewed article on climate change and marine biodiversity. Follow these strict verification rules:

1. Closed-World Grounding: Only include claims, species percentages, and timeline projections explicitly stated in the article.
2. Citation Anchoring: After every statistical claim, include the exact section or quote from the text that supports it.
3. Uncertainty Handling: Do not guess, extrapolate, or pull statistics from outside memory. If a specific projection or metric is not mentioned in the text, explicitly state: "This information is not available in the provided article." """

MITIGATION_STRATEGIES = [
    "Closed-World Constraint & Negative Prompting: Prohibits external training knowledge and trend extrapolation.",
    "Attribution Anchoring & Abstention Clause: Mandates inline source quotes and an explicit fallback phrase when data is missing."
]

HIGH_RISK_DOMAINS = {
    "Healthcare & Clinical Medicine": "Hallucinated drug dosages, clinical trial results, or contraindications can cause misdiagnosis or direct patient harm.",
    "Legal & Regulatory Compliance": "Fabricated case law, non-existent statutes, or misquoted clauses can lead to court sanctions and severe legal liability."
}


def display_exercise_6():
    print("=== EXERCISE 6: HALLUCINATION SPOTTING & MITIGATION ===\n")
    print("Verification-Enforced Prompt:\n")
    print(VERIFICATION_PROMPT)
    print("\nMitigation Strategies:")
    for strat in MITIGATION_STRATEGIES:
        print(f" - {strat}")
    print("\nHigh-Risk Domains:")
    for domain, risk in HIGH_RISK_DOMAINS.items():
        print(f" - {domain}: {risk}")


if __name__ == "__main__":
    display_exercise_6()

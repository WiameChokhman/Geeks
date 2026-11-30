
from agent import get_last_four_turns


# Create a conversation with six completed turns
history = []

for i in range(1, 7):

    history.append({
        "role": "user",
        "content": f"Question {i}"
    })

    history.append({
        "role": "assistant",
        "content": f"Answer {i}"
    })


# Apply context trimming
retained_history = get_last_four_turns(history)


# Display results
print("=" * 45)
print("CONTEXT TRIMMING TEST")
print("=" * 45)

print("\n1. Stored messages:")
print("Total:", len(history))

for message in history:
    print("-", message["content"])


print("\n2. Messages supplied to the model:")
print("Total:", len(retained_history))

for message in retained_history:
    print("-", message["content"])


print("\n3. Messages omitted from current context:")

omitted_history = history[:-len(retained_history)]

for message in omitted_history:
    print("-", message["content"])


print("\n4. Verification:")

assert len(history) == 12
assert len(retained_history) == 8
assert len(omitted_history) == 4

print("SUCCESS: Only the last four completed turns are retained.")

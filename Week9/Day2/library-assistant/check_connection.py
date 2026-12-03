import os
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

api_key = os.getenv("NVIDIA_API_KEY")
if not api_key or api_key == "PASTE_YOUR_NVIDIA_KEY_HERE":
    raise RuntimeError("Set NVIDIA_API_KEY in your local .env file first.")

client = OpenAI(
    base_url=os.getenv("BASE_URL", "https://integrate.api.nvidia.com/v1"),
    api_key=api_key,
    timeout=60.0,
    max_retries=0,
)

response = client.chat.completions.create(
    model=os.getenv("MODEL", "openai/gpt-oss-20b"),
    messages=[{"role": "user", "content": "Say hello in one short sentence."}],
    max_tokens=128,
    stream=False,
)
message = response.choices[0].message
if not message.content:
    raise RuntimeError("No final answer was returned.")
print(message.content)

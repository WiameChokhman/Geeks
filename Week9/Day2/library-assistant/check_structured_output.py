import os
from dotenv import load_dotenv
from openai import OpenAI
from pydantic import BaseModel, ConfigDict

load_dotenv()


class ConnectionResult(BaseModel):
    model_config = ConfigDict(extra="forbid")
    ok: bool


api_key = os.getenv("NVIDIA_API_KEY")
if not api_key or api_key == "PASTE_YOUR_NVIDIA_KEY_HERE":
    raise RuntimeError("Set NVIDIA_API_KEY in your local .env file first.")

client = OpenAI(
    base_url=os.getenv("BASE_URL", "https://integrate.api.nvidia.com/v1"),
    api_key=api_key,
    timeout=60.0,
    max_retries=0,
)

try:
    response = client.beta.chat.completions.parse(
        model=os.getenv("MODEL", "openai/gpt-oss-20b"),
        messages=[{"role": "user", "content": 'Return the object {"ok": true}.'}],
        response_format=ConnectionResult,
        max_tokens=128,
    )
    parsed = response.choices[0].message.parsed
    if parsed is None:
        raise RuntimeError("The endpoint accepted the request but returned no parsed object.")
    print("PASS: response_format accepted and Pydantic validation succeeded.")
    print(parsed.model_dump_json(indent=2))
except Exception as exc:
    print("FAIL: structured-output compatibility check failed.")
    print(f"{type(exc).__name__}: {exc}")
    print("Do not silently remove response_format or change the required model.")
    raise

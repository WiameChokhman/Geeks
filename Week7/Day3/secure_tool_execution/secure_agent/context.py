from dataclasses import dataclass
from typing import FrozenSet
import time


@dataclass(frozen=True)
class ExecutionContext:
    """Trusted execution metadata; never construct this from model-generated claims."""
    user_id: str
    permissions: FrozenSet[str]
    request_id: str
    deadline: float

    @classmethod
    def create(cls, user_id: str, permissions, request_id: str, timeout_seconds: float):
        return cls(
            user_id=user_id,
            permissions=frozenset(permissions),
            request_id=request_id,
            deadline=time.monotonic() + timeout_seconds,
        )

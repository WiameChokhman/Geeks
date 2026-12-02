
from dataclasses import dataclass


@dataclass
class ExecutionContext:
    user_id: str
    permissions: frozenset[str]
    request_id: str
    deadline: float

from dataclasses import asdict, dataclass
from typing import Optional
import json
import threading
import time


@dataclass
class ToolEvent:
    request_id: str
    tool_name: str
    status: str
    duration_ms: float
    error_code: Optional[str] = None


class TraceStore:
    def __init__(self):
        self._events = []
        self._lock = threading.Lock()

    def add(self, event: ToolEvent):
        with self._lock:
            self._events.append(event)

    def all(self):
        with self._lock:
            return list(self._events)

    def to_json(self):
        return json.dumps([asdict(e) for e in self.all()], indent=2)


TRACE_STORE = TraceStore()

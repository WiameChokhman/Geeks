from dataclasses import dataclass
from typing import Callable, Mapping, Any


@dataclass(frozen=True)
class ToolDefinition:
    name: str
    required_permission: str
    required_arguments: frozenset
    handler: Callable


class ToolRegistry:
    def __init__(self):
        self._tools = {}

    def register(self, tool: ToolDefinition):
        if tool.name in self._tools:
            raise ValueError(f"Tool already registered: {tool.name}")
        self._tools[tool.name] = tool

    def get(self, name: str):
        return self._tools.get(name)

    def names(self):
        return tuple(sorted(self._tools))

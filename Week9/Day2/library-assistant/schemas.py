from typing import Literal
from pydantic import BaseModel, ConfigDict, Field


class LibraryResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    book_title: str = Field(min_length=1)
    book_id: str | None
    status: Literal["available", "unavailable", "not_found", "error"]
    message: str = Field(min_length=1)

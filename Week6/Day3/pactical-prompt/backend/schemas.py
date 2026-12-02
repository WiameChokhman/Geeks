
from typing import Literal
from pydantic import BaseModel, ConfigDict


class SupportExtraction(BaseModel):

    model_config = ConfigDict(extra="forbid")

    category: Literal[
        "order_status",
        "return_request",
        "refund_status",
        "payment_issue"
    ]

    order_id: str | None
    needs_clarification: bool
    clarification_question: str | None

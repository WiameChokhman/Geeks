
from schemas import SupportExtraction
from pydantic import ValidationError

try:
    result = SupportExtraction.model_validate({
        "category": "order_status",
        "order_id": "A104",
        "approved": True,
    })

    print(result)

except ValidationError as e:
    print("Validation error:")
    print(e)

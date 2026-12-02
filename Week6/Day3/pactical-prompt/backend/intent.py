
import re

from schemas import SupportExtraction


def analyze_message(message):

    text = message.lower()

    # Extraire le numéro de commande
    match = re.search(r"\bA\d+\b", message.upper())
    order_id = match.group() if match else None

    # Identifier la catégorie
    if any(word in text for word in ["refund", "reimbursement"]):
        category = "refund_status"

    elif any(word in text for word in ["return", "send back"]):
        category = "return_request"

    elif any(word in text for word in ["payment", "paid", "charge", "transaction"]):
        category = "payment_issue"

    else:
        category = "order_status"

    # Déterminer si une clarification est nécessaire
    needs_clarification = (
        category in ["order_status", "refund_status"]
        and order_id is None
    )

    if needs_clarification:
        clarification_question = "What is your order number?"
    else:
        clarification_question = None

    # Valider et retourner les données structurées
    result = SupportExtraction(
        category=category,
        order_id=order_id,
        needs_clarification=needs_clarification,
        clarification_question=clarification_question
    )

    return result.model_dump()

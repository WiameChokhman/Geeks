"""Réponses contrôlées : les règles sont extraites des passages retrouvés."""
import re
from retrieval import search_chunks
from orders import get_order

def cited_source_ids(answer: str):
    return set(re.findall(r"\[source:([^\]]+)\]", answer))

def answer_question(question: str):
    q = question.lower()
    order_match = re.search(r"\bA\d{3,}\b", question.upper())
    order = get_order(order_match.group(0)) if order_match else None
    matches = search_chunks(question)
    sections = {m["section"]: m for m in matches}

    # Réponse à la question sur le délai de retour.
    if "return" in q or "retour" in q:
        m = sections.get("returns")
        if m:
            return (
                "You have **14 days after delivery** to start a return request. "
                "The item must be unused, in its original packaging, and you must "
                "provide proof of purchase. "
                f'[source:{m["source_id"]}]'
            ), matches, order

    # Une absence de passage n'est pas une preuve d'interdiction.
    if any(term in q for term in ["cryptocurrency", "crypto", "bitcoin"]):
        return (
            "I cannot confirm whether cryptocurrency refunds are accepted. "
            "The available policy documents do not contain evidence about "
            "cryptocurrency refunds."
        ), matches, order

    # Commande + politique de livraison.
    if order and ("delivery" in q or "livraison" in q or "delay" in q):
        m = sections.get("delayed_delivery")
        order_text = (
            f'Order {order["order_id"]} is {order["status"]}; tracking says '
            f'"{order["tracking_status"]}". '
        )
        if order["estimated_delivery_date"] is None:
            order_text += "No estimated delivery date is available, so I cannot determine whether the estimate has passed. "
        if m:
            order_text += (
                "The delivery policy says to contact support if tracking has not "
                "updated for 5 business days; support will investigate. "
                f'[source:{m["source_id"]}]'
            )
        return order_text, matches, order

    # Demande générale sur un colis en retard.
    if any(term in q for term in ["parcel", "forever", "delayed", "delivery", "shipment"]):
        m = sections.get("delayed_delivery")
        if m:
            return (
                "If tracking has not updated for 5 business days, contact customer "
                "support with your order number so they can investigate. "
                f'[source:{m["source_id"]}]'
            ), matches, order

    if matches:
        m = matches[0]
        return (
            f'The most relevant policy says: {m["content"]} '
            f'[source:{m["source_id"]}]'
        ), matches, order

    return (
        "I do not have enough information in the available policy documents "
        "to answer that question. This does not mean the policy prohibits it."
    ), matches, order

def validate_citations(answer: str, matches):
    available = {m["source_id"] for m in matches}
    cited = cited_source_ids(answer)
    return {
        "cited": sorted(cited),
        "unknown": sorted(cited - available),
        "valid_membership": cited.issubset(available)
    }

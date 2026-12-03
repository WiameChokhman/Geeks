"""Simulation très simple d'une API de commandes."""

ORDERS = {
    "A104": {
        "order_id": "A104",
        "status": "shipped",
        "carrier": "ExampleExpress",
        "tracking_status": "In transit",
        "estimated_delivery_date": None,
        "delivered_at": None
    }
}

def get_order(order_id: str):
    """Retourne les données de commande ou None si inconnue."""
    return ORDERS.get(order_id.upper())

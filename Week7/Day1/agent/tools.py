
import json

def get_order_status(order_id):
    with open("data/orders.json", "r", encoding="utf-8") as file:
        orders = json.load(file)

    for order in orders:
        if order["order_id"] == order_id:
            return order

    return {"error": "Order not found"}


def search_delivery_policy(status):
    with open("data/policies.json", "r", encoding="utf-8") as file:
        policies = json.load(file)

    for policy in policies:
        if policy["status"] == status:
            return policy

    return {"error": "No policy found for this status"}

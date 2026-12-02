
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Orders database (synthetic data)
const orders = {
    A104: {
        order_id: "A104",
        user_id: "demo-user-1",
        status: "delivered",
        delivery_estimate: "2026-12-02"
    },

    A205: {
        order_id: "A205",
        user_id: "demo-user-1",
        status: "delivered",
        delivery_estimate: null
    },

    A407: {
        order_id: "A407",
        user_id: "demo-user-2",
        status: "processing",
        delivery_estimate: null
    }
};

// Get order status with ownership verification
app.get("/orders/:order_id", (req, res) => {
    const orderId = req.params.order_id;

    // Trusted identity sent by the backend
    const userId = req.headers["x-user-id"];

    const order = orders[orderId];

    // Hide orders that don't exist or belong to another user
    if (!order || order.user_id !== userId) {
        return res.status(404).json({
            error: "Order unavailable"
        });
    }

    // Do not expose internal user_id
    const { user_id, ...orderData } = order;

    res.json(orderData);
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Express server running on http://localhost:${PORT}`);
});

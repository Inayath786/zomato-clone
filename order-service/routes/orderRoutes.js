const express = require("express");
const { createOrder, getOrders, updateOrderStatus } = require("../service/orderService.js");
const {authenticate} = require("../middlewares/authMiddleware.js");

const router = express.Router();

// Create Order
router.post("/",  async (req, res) => {
  try {
    const { userId,restaurantId, items } = req.body;
    const order = await createOrder(userId, restaurantId, items);
    res.status(201).json(order);
  }catch (err) {
  console.error("Full error:", err);   // log entire error object
  res.status(400).json({ message: err.message || "Error", error: err });
}
});



// Get User’s Orders
router.get("/:userId", async (req, res) => {
  const userId=req.params.userId
  const orders = await getOrders(userId);
  res.json(orders);
});

// Update Order Status
router.patch("/:id/status", async (req, res) => {
  const order = await updateOrderStatus(req.params.id, req.body.status);
  res.json(order);
});

module.exports = router;

const express = require("express");
const { createPayment, getUserPayments } = require("../services/paymentservice");
const authenticate = require("../middlewares/auth");

const router = express.Router();

// Create payment
router.post("/", async (req,res) => {
  try {
    const { orderId, amount, method } = req.body;
    const payment = await createPayment(req.user.id, orderId, amount, method);
    res.status(201).json(payment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get user payments
router.get("/", async (req,res) => {
  const payments = await getUserPayments(req.user.id);
  res.json(payments);
});

module.exports = router;

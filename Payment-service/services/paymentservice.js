const Payment = require("../models/payment");
const axios = require("axios");

async function createPayment(userId, orderId, amount, method) {
  // Step 1: Validate order exists & amount matches via Order Service
  const orderResp = await axios.get(`http://localhost:7000/orders/${orderId}`, {
    // headers: { Authorization: `Bearer ${process.env.ORDER_SERVICE_TOKEN}` }
  });
  if (!orderResp.data) throw new Error("Order not found");
  if (orderResp.data.totalAmount !== amount) throw new Error("Amount mismatch");

  // Step 2: Create payment
  const payment = await Payment.create({ userId, orderId, amount, method, status: "success" });

  // Step 3: Update order status in Order Service
  // await axios.patch(`http://localhost:3002/orders/${orderId}/status`, { status: "confirmed" }, {
  //   headers: { Authorization: `Bearer ${process.env.ORDER_SERVICE_TOKEN}` }
  // });

  return payment;
}

async function getUserPayments(userId) {
  return await Payment.find({ userId });
}

module.exports = { createPayment, getUserPayments };

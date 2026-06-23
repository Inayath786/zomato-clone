const Order = require("../models/order");
const axios = require("axios");

async function createOrder(userId, restaurantId, items) {
  // Validate with Restaurant Service
  // const resp = await axios.post("http://localhost:5000/restaurants/validate", {
  //   restaurantId,
  //   items,
  // });

  // if (!resp.data.valid) {
  //   throw new Error("Invalid food items");
  // }

  // Calculate total
  const totalAmount = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return await Order.create({
    userId,
    restaurantId,
    items,
    totalAmount,
  });
}

async function getOrders(userId) {
  return await Order.find({ userId });
}

async function updateOrderStatus(orderId, status) {
  return await Order.findByIdAndUpdate(orderId, { status }, { new: true });
}

module.exports = { createOrder, getOrders, updateOrderStatus };

const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: String,
  restaurantId: String,
  items: [{ foodId: String, name: String, price: Number, quantity: Number }],
  totalAmount: Number,
  status: {
    type: String,
    enum: ["pending", "confirmed", "preparing", "delivered", "cancelled"],
    default: "pending",
  },
  paymentStatus: {
    type: String,
    enum: ["unpaid", "paid"],
    default: "unpaid",
  },
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);

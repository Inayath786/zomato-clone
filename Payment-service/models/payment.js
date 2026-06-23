const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  orderId: { type: String, required: true },
  userId: { type: String, required: true },
  amount: { type: Number, required: true },
  method: { type: String, enum: ["card","wallet","upi"], default: "card" },
  status: { type: String, enum: ["pending","success","failed"], default: "pending" }
}, { timestamps: true });

module.exports = mongoose.model("Payment", paymentSchema);

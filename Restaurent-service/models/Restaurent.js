const mongoose=require("mongoose")

const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  owner: { type: mongoose.Schema.Types.ObjectId}, // from Auth service
  address: String,
  cuisine: String,
}, { timestamps: true });

module.exports = mongoose.model("Restaurant", restaurantSchema);
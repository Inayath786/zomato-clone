const express=require("express")
const {authenticate,authorize}=require("../middlewares/authmiddlewares.js")
const { createRestaurant, getRestaurants}=require("../controllers/restaurantController.js")

const router=express.Router()

router.post("/",createRestaurant)
router.get("/",getRestaurants)
router.post("/validate", async (req, res) => {
  try {
    const { restaurantId } = req.body;
    const restaurant = await Restaurant.findById(restaurantId);
    if (!restaurant) return res.status(404).json({ message: "Restaurant not found" });

    // Optional: check if all items exist in menu
    // const menu = await Menu.find({ restaurant: restaurantId });
    // Validate items here

    res.status(200).json({ message: "Restaurant valid" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports=router;
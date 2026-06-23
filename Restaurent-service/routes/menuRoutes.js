const express=require("express")
const { authenticate, authorize}=require("../middlewares/authmiddlewares.js")
const {createMenu,getMenu}=require("../controllers/menuController.js")
const router=express.Router()

router.post("/",createMenu)
router.get("/:restaurantId",getMenu)

module.exports=router;
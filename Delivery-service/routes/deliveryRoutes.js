const express=require("express")
const authenticate=require("../middlewares/auth")
const {assignOrder,updateOrderStatus,getDelivery}=require("../services/DeliveryService")

const router=express.Router()

router.post("/",authenticate,async (req,res)=>{
    try{
    const {orderId,driverId}=req.body
    const delivery=await assignOrder(orderId,driverId)
    return res.status(200).json({message:"Delivery assigned",delivery})
    }catch(err){
        return res.status(404).json({message:err.message})
    }
})

router.patch("/:orderId/status",authenticate, async (req,res)=>{
    const orderId=req.params.orderId
    const {status}=req.body
    try{
    const delivery=await updateOrderStatus(orderId,status)
    return res.status(200).json({message:"Delivery status Updated",delivery})
    }
    catch(err){
        return res.status(404).json({message:err.message})
    }
})

router.get("/:orderId",authenticate, async (req,res)=>{
    const orderId=req.params.orderId
    try{
        const delivery=await getDelivery(orderId)
         res.json(delivery)
    }catch(err){
         return res.status(200).json({message:err.message})
    }
})

module.exports=router;
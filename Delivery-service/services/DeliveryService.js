const Delivery=require("../models/Delivery")
const axios=require("axios")

async function assignOrder(orderId,driverId){
    const delivery=await Delivery.findOneAndUpdate(
        {orderId},
        {status:"assigned"},
        {new:true}
    )
    if(!delivery){
        return res.status(404).json({message:"Delivery not found"})
    }
    return res.status(200).json({message:"Delivery Assigned"})
}

async function updateOrderStatus(orderId,status){
    const delivery=await Delivery.findByIdAndUpdate(
        {orderId},
        {status},
        {new:true}
    )
    if(!delivery){
         return res.status(404).json({message:"Delivery not found"})
    }
    if(status === "delivered"){
         await axios.patch(`http://localhost:3002/orders/${orderId}/status`, { status: "delivered" });
    }

    return delivery
}

async function getDelivery(){
    const delivery=await Delivery.findOne({orderId})
    return delivery
}

module.exports={assignOrder,updateOrderStatus,getDelivery}
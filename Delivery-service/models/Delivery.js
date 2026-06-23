const mongoose=require("mongoose")

const DeliverySchema=new mongoose.Schema({
    orderId:{type:String,required:true},
    driverId:{type:String,required:true},
    status:{type:String,enum:["pending","assigned","picked_up","on_the_way","delivered"],default:"pending"},
    location:{lat:Number,lng:Number}
},{timestamps:true})

module.exports=mongoose.model("Delivery",DeliverySchema)
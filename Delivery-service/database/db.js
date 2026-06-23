const mongoose=require("mongoose")

async function connectdb(){
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/deliverydb")
        console.log("connected to Delivery DB")
    }catch(err){
        console.log("Error connecting to Delivery DB")
        process.exit(1)
    }
}

module.exports=connectdb;
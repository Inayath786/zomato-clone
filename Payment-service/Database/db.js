const mongoose=require("mongoose")

async function connectdb(){
    try{
       await mongoose.connect("mongodb://127.0.0.1:27017/paymentdb")
        console.log("mongodb connected")
    }catch(err){
        console.error("Error connecting to database",err)
        process.exit(1)
    }
}

module.exports=connectdb;
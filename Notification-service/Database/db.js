const mongoose=require("mongoose")

async function connectdb(){
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/NotificationDb")
        console.log("Connected to NotificationDb")
    }catch(err){
        console.error("Error occured connecting to notification db")
        process.exit(1)
    }
}

module.exports=connectdb
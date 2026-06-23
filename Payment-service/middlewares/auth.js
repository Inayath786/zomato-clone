const jwt=require("jsonwebtoken")

function authenticate(req,res,next){
    const authHeader=req.headers.authorization
    if(!authHeader){
        return res.status(404).json({message:"Token not provided"})
    }
    const token=authHeader.split(" ")[1]
    try{
        const payload=jwt.verify(token,"inayath123")
        req.user=payload
        next()
    }catch(err){
        console.log("Error occured at authentication",err)
    }
}

module.exports=authenticate
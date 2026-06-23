const jwt=require("jsonwebtoken")

function authenticate(req,res,next){
    const authHeader=req.headers.authorization
    if(!authHeader){
        return res.status(401).json({message:"No token Provided"})
    }
    const token=authHeader.split(" ")[1]
    try{
        const payload=jwt.verify(token,"inayath123")
        req.user=payload
    }catch(err){
        return res.status(401).json({message:"invalid token provided"})
    }
}

module.exports=authenticate;
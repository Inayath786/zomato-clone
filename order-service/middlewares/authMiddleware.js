const jwt=require("jsonwebtoken")

function authenticate(req,res,next){
    const authHeader=req.header["authorization"]
    if(!authHeader){
        return res.status(401).json({message:"Token not Provided"})
    }
    const token=authHeader.split("")[1];
    try{
        const payload=jwt.verify(payload,process.env.SECRET_KEY)
        req.user={id:payload.sub,role:payload.role}
        next()
    }catch(err){
        return res.status(403).json({message:"Something went wrong"})
    }
}



module.exports={authenticate}
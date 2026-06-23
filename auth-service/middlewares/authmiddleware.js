const jwt=require("../utils/jwt.js")

function authenticate(req,res,next){
    const authHeader=req.header["authorization"]
    if(!authHeader){
        return res.status(401).json({message:"Token not found"})
    }
    const token=authHeader.split("")[1]
    try{
    const payload=jwt.verifyToken(token)
    req.user={id:payload.sub,role:payload.role}
    next()
    }catch(err){
        return res.status(404).json({message:"Something went wrong"})
    }
}

function authorize(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) return res.status(403).json({ message: 'Forbidden' });
    next();
  };
}

module.exports={authenticate,authorize};
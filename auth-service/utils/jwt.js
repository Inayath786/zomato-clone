const jwt=require("jsonwebtoken")

function generateToken(payload){
    return jwt.sign(payload,"inayath123",{expiresIn:"1d"})
}

function verifyToken(token){
    return jwt.verify(token,process.env.SECRET_KEY)
}

module.exports={generateToken,verifyToken}
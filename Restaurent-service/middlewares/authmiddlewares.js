const jwt=require("jsonwebtoken")


function authenticate(req, res, next) {
    const authHeader = req.headers["authorization"];
if (!authHeader) {
    return res.status(401).json({ message: "Token not Provided" });
}

const [bearer, token] = authHeader.split(" ");
if (bearer !== "Bearer" || !token) {
    return res.status(401).json({ message: "Invalid token format" });
}

try {
    const payload = jwt.verify(token, "inayath123");
    req.user = { id: payload.sub, role: payload.role };
    next();
} catch (err) {
    console.error("JWT verification error:", err.message);
    return res.status(403).json({ message: "Invalid or expired token", error: err.message });
}

}




function authorize(...roles){
    return (req,res,next)=>{
        if (!roles.includes(req.user.role)) return res.status(403).json({ message: "Forbidden" });
    next();
    }
}

module.exports={authenticate,authorize}
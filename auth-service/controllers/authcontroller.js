const bcrypt=require("bcrypt")
const User=require("../models/User")
const {generateToken}=require("../utils/jwt.js")

exports.register= async (req,res)=>{
    try{
    const {name,email,password,role}=req.body
    if(!name || !email || !password || !role){
        return res.status(404).json({message:"Provide all details"})
    }
    const existinguser=await User.findOne({email})
    if(existinguser){
        return res.status(404).json({message:"Email already exist try another"})
    }
    const hashedPassword=await bcrypt.hash(password,10)
    const user=await User.create({name,email,password:hashedPassword,role})
    const token=generateToken({ sub: user._id, role: user.role })

    return res.status(200).json({message:"User registered successfully",token:token})
}catch(err){
    console.error("Error occured",err)
}
}

exports.login= async (req,res)=>{
    try{
    const {email,password}=req.body
    if(!email || !password){
        return res.status(404).json({message:"Provide valid details"})
    }
    const user=await User.findOne({email})
    if(!user){
        return res.status(404).json({message:"Email doesnt exist"})
    }
    const ok=await bcrypt.compare(password,user.password)
    if(!ok){
        return res.status(404).json({message:"Password not correct"})
    }

    const token= generateToken({ sub: user._id, role: user.role })
    return res.status(200).json({message:"Login successful",token})
    } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error' });
  }
}


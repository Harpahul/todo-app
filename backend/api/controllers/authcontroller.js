const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const User=require('../models/user');

exports.signup=async(req,res)=>{
    try{
        const{name,email,password}=req.body;
        if(!name||!email||!password){
            return res.status(404).json({message:"All fields required"});
        }
        const existinguser=await User.findOne({email});
        if(existinguser){
            return res.status(409).json({message:"Email exists"});
        }
        const hash=await bcrypt.hash(password,10);
        const user=new User({
            name,
            email,
            password:hash
        });
        const result=await user.save();
        res.status(200).json({
            message:"User Created",
            userId:result._id
        });

    }catch(err){
        res.status(500).json({error:err.message});
    }
};
exports.login=async(req,res)=>{
    try{
        const{email,password,rememberMe}=req.body;
        const user=await User.findOne({email});
        if(!user){
            return res.status(401).json({message:'User not found'});
        }
        const match=await bcrypt.compare(password,user.password);
        if(!match){
            return res.status(401).json({message:"wrong password"});    
        }
        const token = jwt.sign(
            {userId:user._id},
            process.env.JWT_KEY,
            {
                expiresIn:rememberMe?"7d":"1h"
            }
        );
        res.status(200).json({
            token,
            userId:user._id
        });
    }catch(err){
        res.status(500).json({error:err.message});
    }
};
exports.logout=(req,res)=>{
    res.status(200).json({
        message:"Logged Out"
    });
};
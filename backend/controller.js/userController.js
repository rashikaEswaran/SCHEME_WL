const bcrypt=require("bcrypt");
const User=require("../models/user")
const loginUsers=async(req,res)=>{
    try{
        const {name,email,password}=req.body
        const hasedpassword=await bcrypt.hash(password,10)    

        const  user=new User({
            name,
            email,
            password:hasedpassword
        })
        
        const exitingUsers= await User.findOne({email})
        if(exitingUsers)
        {
            return res.status(409).json({
                success:false,
                exits:true,
                message:"User already exiting"
            })
        }await user.save()
        res.status(200).json({
            success:true,
            message:"data stored success!!",
            data:user
        })

    }catch(error)
    {
        if(error.message==="validationError")
        {
            return res.status(400).json({
               success:false,
               message:error.message
            })
        }

        if(error.code===11000)
        {
            return res.status(409).json({
                success:true,
                message:"Duplicate entry!"
            })
        }
        res.status(500).json({
            success:false,
            message:"Registered!!!",
            data:error
        })
    }
} 
const getUsers= async (req,res)=>{
    try{
         const users=await User.find().select("-password")
         res.status(200).json({
            success:true,
            message:"fetched datas success!!!",
            data:users
         })
    }catch(error)
    {
        res.status(500).json({
            success:false,
            message:error.data
        })
    }
}
module.exports={loginUsers,getUsers}
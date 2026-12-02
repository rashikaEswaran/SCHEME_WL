const bcrypt=require("bcrypt");
const User=require("../models/user")
const jwt = require("jsonwebtoken");

const Signup=async(req,res)=>{
    try{

        const {name,email,password,age}=req.body
        const hasedpassword=await bcrypt.hash(password,10)    
        const  user=new User({
            name,
            email,
            password:hasedpassword,
            age
        })


        const existingUser= await User.findOne({email})
        if(existingUser)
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
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
} 


const loginUser=async (req,res)=>{
        try{
        const {email,password} = req.body;



        const user = await User.findOne({email});
        if(!user)
        {
            return res.status(404).json({
                success:false,
                message:"User not found... Kindly signup"
            });
        }

        const valid = await bcrypt.compare(
            password,
            user.password
        );
        if(!valid)
        {
            return res.status(401).json({
                success:false,
                message:"Invalid password"
            });
        }

        const token = jwt.sign(
            {
                id:user._id,
                role:"user"
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"1d"
            }
        );

        res.status(200).json({
            success:true,
            message:"Login success",
            token:token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
        });


    }
    catch(error)
    {
        res.status(500).json({
            success:false,
            message:error.message
        });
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
module.exports={Signup,getUsers,loginUser}
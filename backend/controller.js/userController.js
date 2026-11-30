const User=require("../models/user")
const loginUsers=async(req,res)=>{
    try{
        const {name,email,password,age}=req.body
        const  user=new User({
            name,
            email,
            password
        })
        
        const exitingUsers= await User.findOne({email})
        if(exitingUsers)
        {
            return res.status(409).json({
                success:false,
                exits:true,
                message:"User already exiting"
            })
        }
        
    
        if(!name || !email || !password )
        {
            return res.status(400).json({
                success:false,
                message:"kindly fill all above fields!"
            })
        }

         await user.save()
        res.status(200).json({
            success:true,
            message:"data stored success!!",
            data:user
        })

    }catch(error)
    {
        res.status(500).json({
            success:false,
            message:"Registered!!!",
            data:error
        })
    }
}
module.exports={loginUsers}
const bcrypt=require("bcrypt");
const User=require("../models/user")
const jwt = require("jsonwebtoken");
const { PutObjectCommand } = require("@aws-sdk/client-s3");
const crypto = require("crypto");
const s3 = require("../config/s3");
const { GetObjectCommand } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");


const Signup=async(req,res,next)=>{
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
                success:false
      })

        }await user.save()

        res.status(200).json({
            success:true,
            message:"data stored success!!",
            data:user
        })

    }catch(error)
    {
        
        next(error);
    }
} 


const loginUser=async (req,res,next)=>{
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
       next(error);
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



const uploadProfilePhoto=async (req,res,next)=>{
        try{
           
            if(!req.file)
            {
                return res.status(400).json({
                    success:false,
                    message:"Please Upload an image"
                });
            }

            const fileExtension=req.file.mimetype.split("/")[1];
            const fileName=`profile-photos/${req.user.id}/${crypto.randomUUID()}.${fileExtension}`;
            


            const command=new PutObjectCommad({
                Bucket: process.env.AWS_S3_BUCKET_NAME,
                Key: fileName,
                Body: req.file.buffer,
                ContentType: req.file.mimetype
            });
            await s3.send(command);
            const updatedUser = await User.findByIdAndUpdate(
            req.user.id,{
            profilePhotoKey: fileName},
           {
            new: true
           });


           if (!updatedUser) {
           return res.status(404).json({
           success: false,
           message: "User not found"
          });
        }
         return res.status(200).json({
         success: true,
         message: "Profile photo uploaded successfully",
         imageKey: fileName
       });


        }catch(error){
           next(error);
        }
}



const getProfilePhoto = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    if (!user.profilePhotoKey) {
      return res.status(404).json({
        success: false,
        message: "Profile photo not found"
      });
    }

    const command = new GetObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: user.profilePhotoKey
    });

    const imageUrl = await getSignedUrl(s3, command, {
      expiresIn: 3600
    });

    return res.status(200).json({
      success: true,
      message: "Profile photo retrieved successfully",
      imageUrl
    });

  } catch (error) {
    console.error("Profile photo retrieval error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve profile photo"
    });
  }
};




module.exports={Signup,getUsers,loginUser,uploadProfilePhoto,getProfilePhoto}
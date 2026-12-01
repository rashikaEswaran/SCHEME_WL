const mongoose=require("mongoose")


const userSchema=new mongoose.Schema(
    {

        name:
        {
            type:String,
            required:true,
            minlength:[3,"Enter valid uername"]
        },
        email:
        {
             type:String,
             required:true,
             trim:true,
             unique:true,
             lowercase:true
        },
        password:
        {
            type:String,
            required:true
        }
    })


module.exports=mongoose.model("User",userSchema)
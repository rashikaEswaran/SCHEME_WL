const express=require("express")
const cors=require("cors")

const app=express()
app.use(cors())
app.use(express.json())

const userRoutes = require("./routes/userRoutes")
console.log("USER ROUTES IMPORTED");


const connectDB=require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()

app.use("/api/user",userRoutes)
console.log("USER ROUTES MOUNTED");

app.get("/api/get",(req,res)=>
{
    res.status(200).json({
        message:"Ok success"
    })
})

app.listen(5000,()=>{
    console.log("server is running")
})
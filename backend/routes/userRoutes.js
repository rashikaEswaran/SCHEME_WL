const express=require("express")
const router=express.Router()

const { Signup, loginUser, getUsers } = require("../controller.js/userController");
router.post("/signup",Signup);
router.post("/loginverify",loginUser);
router.get("/getuser",getUsers)



module.exports=router;
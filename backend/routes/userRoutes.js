const express=require("express")
const router=express.Router()

const { loginUsers, getUsers } = require("../controller.js/userController");
router.post("/login",loginUsers);
router.get("/getuser",getUsers);



module.exports=router;
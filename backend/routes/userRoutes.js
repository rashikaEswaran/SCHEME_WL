const express=require("express")
const router=express.Router()

const { loginUsers } = require("../controller.js/userController");
router.post("/login",loginUsers);
module.exports=router;
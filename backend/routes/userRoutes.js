const express=require("express")
const router=express.Router()

const { Signup, loginUser, getUsers,uploadProfilePhoto,
  getProfilePhoto } = require("../controller.js/userController");
const authmiddleware = require("../middleware/authmiddleware.js");
const upload = require("../middleware/uploadmiddleware");


router.post("/signup",Signup);
router.post("/loginverify",loginUser);
router.get("/getuser",getUsers)
 
router.post(
  "/upload-profile-photo",
  authmiddleware,
  upload.single("profilePhoto"),
  uploadProfilePhoto
);


router.get(
  "/get-profile-photo",
  authmiddleware,
  getProfilePhoto
);


module.exports=router;
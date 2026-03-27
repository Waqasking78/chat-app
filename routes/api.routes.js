const express = require("express");
const router = express.Router();
const User = require("../models/User");
const isAuth = require("../middlewares/isAuth")
const { upload, uploadImage, deleteImage } = require("../config/cloudinary");
const validateFile = require("../middlewares/validateFile");

router.post("/users", async (req, res) => {
    const q = req.query.q;
    const users = await User.find({ username: { $regex: `^${q}`, $options: "i" } }).lean().select("-hash -password -salt")
    res.json(users)
})

router.post("/upload/profilePic", isAuth, upload.single("file"), validateFile, async function (req, res) {
    try {
    const userSession = req.user;

    const user = await User.findById(userSession._id)

    if(user.profilePic.publicId !== "default"){
        await deleteImage(user.profilePic.publicId)
    }


    const buffer = req.file.buffer;
    const result = await uploadImage(buffer);
    const updatedUser = await User.findByIdAndUpdate(user._id, { profilePic: { url: result.secure_url, publicId: result.public_id } }, { new: true })
    req.flash("success", "File updated Successfully.")
    res.redirect("/profile")
    } catch (error) {
        console.log(error)
        req.flash("error", "Something went wrong.")
        res.redirect("/profile")
    }
})


module.exports = router;
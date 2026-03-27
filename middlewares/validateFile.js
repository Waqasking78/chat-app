function validateFile(req, res, next){
    const file = req.file;
    if(!file){
        req.flash("error", "No file uploaded.")
        return res.redirect("/profile")
    }
    if(file.size > 1024 * 1024 * 4){
        req.flash("error", "File size should be less than 4MB.")
        return res.redirect("/profile")
    }
    if(!file.mimetype.startsWith("image/")){
        req.flash("error", "File type should be image.")
        return res.redirect("/profile")
    }
    next()
}

module.exports = validateFile
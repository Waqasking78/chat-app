const cloudinary = require("cloudinary").v2;
const multer = require("multer")

const storage = multer.memoryStorage()
const upload = multer({ storage })


cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})

const uploadImage = (buffer) => {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            {folder: "chatApp/profile-pics"},
            (error, result) => {
                if(error){
                    reject(error)
                }else{
                    resolve(result)
                }
            }
        )
        uploadStream.end(buffer)
    })
}

const deleteImage = (publicId) => {
    return new Promise((resolve, reject) => {
        cloudinary.uploader.destroy(publicId, (error, result) => {
            if(error){
                reject(error)
            }else{
                resolve(result)
            }
        })
    })
}

module.exports = {upload, uploadImage, deleteImage}
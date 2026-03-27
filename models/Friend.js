const mongoose = require("mongoose")

const friendSchema = new mongoose.Schema(
    {
        participants: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
            }
        ],
        key: {
            type: String,
            unique: true,
            required: true
        },
        
    },
    { timestamps: true }
)

module.exports = mongoose.model("Friend", friendSchema)

const mongoose = require("mongoose");
const plm = require("passport-local-mongoose").default;

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
    },

    username: {
      type: String,
      required: true,
      unique: true,
    },
    friends: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    profilePic: {
      url: {
        type: String,
        default: "https://res.cloudinary.com/dxofv1wgd/image/upload/v1774628261/default-profile-picture-ui-element-template-default-profile-picture-ui-element-template-editable-isolated-vector-dashboard-265145921_zn3ter.webp"
      },
      publicId: {
        type: "String",
        default: "default"
      },
      _id: false,
    },
  },
  { timestamps: true }
);

// adds username + password + auth methods
userSchema.plugin(plm);

module.exports = mongoose.model("User", userSchema);
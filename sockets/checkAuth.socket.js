const User = require("../models/User");

module.exports = (io) => {
    io.use(async (socket, next) => {
    const session = socket.handshake.session;

    if (!session?.passport?.user) {
        console.log("unauthorized")
        return next(new Error("Unauthorized"));
    }

    const user = await User.findById(session.passport.user).lean();

    if (!user) {
        console.log("user not found")
        return next(new Error("User not found"));
    }

    socket.user = user._id; // attach full user
    console.log("user authenticated")
    next();
    });
}
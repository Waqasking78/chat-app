const User = require("../models/User")
const Friend = require("../models/Friend")

function formatDate(rawDate) {
    let date = new Date(rawDate)
    let filteredDate = date.toLocaleString('default', { month: 'long', day: 'numeric', year: 'numeric' })
    return filteredDate;
}

function generateKey(from, to) {
    return [from.toString(), to.toString()].sort().join("_")
}

async function isFriend(req, res, next) {
    const user = req.user;
    const friendId = req.params.id;
    const friendUser = await User.findById(friendId).lean();

    const ifUserFriendWith = await Friend.findOne({ participants: { $in: [user._id, friendId] } }).lean()

    if (!ifUserFriendWith) {
        return res.redirect("/chat")
    } else {
        req.friendUser = friendUser;
        console.log("User found and is friend", friendUser)
    }

    next()
}

function formatDateWithTime(rawDate) {
    let date = new Date(rawDate)
    let filteredDate = date.toLocaleString('default', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: 'numeric' })
    return filteredDate;
}

module.exports = { formatDate, generateKey, isFriend, formatDateWithTime };
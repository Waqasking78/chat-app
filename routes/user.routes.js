const express = require("express");
const { formatDate, isFriend, generateKey, formatDateWithTime } = require("../utils/utils");
const isAuth = require("../middlewares/isAuth")
const Requests = require("../models/Request")
const Friend = require("../models/Friend");
const Message = require("../models/Message");
const Conversation = require("../models/conversation");
const User = require("../models/User");
const router = express.Router();

router.get("/profile", isAuth, (req, res) => {
    const user = req?.user;
    const joinedDate = formatDate(user.createdAt);
    res.render("pages/profile", { user, joinedDate, title: "Profile" });
});

router.get("/requests", isAuth, async (req, res) => {
    const user = req?.user;
    const incomingRequests = await Requests.find({ to: user._id }).populate("from").lean()
    const sentRequests = await Requests.find({ from: user._id }).populate("to").lean()
    res.render("pages/requests", { incomingRequests, sentRequests, formatDate, title: "Requests" });
});

router.get("/discover", (req, res) => {
    res.render("pages/discover", { title: "Discover" });
});

router.get("/chat", isAuth, async (req, res) => {
    const rawConversations = await Conversation.find({participants: {$in: [req.user._id]}}).populate("participants").lean()
    const conversations = rawConversations.map(conversation => {
        const friendUser = conversation.participants.find(
            p => p._id.toString() !== req.user._id.toString()
        );
        return {
            lastMessage: conversation.lastMessage,
            username: friendUser.username,
            userId: friendUser._id.toString()
        }
    })
    console.log(conversations)
    res.render("pages/dashboard", {conversations, title: "Chats"});
});

router.get("/settings", isAuth, (req, res) => {
    res.render("pages/settings", { title: "Settings" });
});

router.get("/chat/:id", isAuth, isFriend, async (req, res) => {
    const friendUser = req.friendUser;
    const user = req.user;
    const key = generateKey(user._id, friendUser._id)
    const messages = await Message.aggregate([
        { $sort: { createdAt: -1 } },
        { $limit: 50 },
        { $sort: { createdAt: 1 } }
    ]);
    res.render("pages/chat", { friendUser, user, messages, formatDate: formatDateWithTime, title: "Chat" });
});

router.get("/new/conversation", isAuth, async (req, res) => {
    const user = req.user;
    const friends = await Friend.find({ participants: { $in: [user._id] } }).populate("participants").limit(10).lean()
    const myId = user._id.toString();

    const filteredFriends = friends.map(friend => {
        return friend.participants.find(
            p => p._id.toString() !== myId
        );
    });

    console.log("filteredFriends", filteredFriends)
    res.render("pages/newConversation", { friends: filteredFriends, title: "New Conversation" });
});

router.get("/profile/:id", isAuth, async (req, res) => {
    const user = await User.findById(req.params.id).lean();
    const joinedDate = formatDate(user.createdAt);
    const key = generateKey(req.user._id, user._id);
    const isFriend = await Friend.findOne({ key }).lean();
    const isRequestSent = await Requests.findOne({ from: req.user._id, to: user._id }).lean();
    const isRequestReceived = await Requests.findOne({ from: user._id, to: req.user._id }).lean();

    res.render("pages/profileViewer", { user, joinedDate, isFriend, isRequestSent, isRequestReceived, title: "Profile" });
});

module.exports = router;
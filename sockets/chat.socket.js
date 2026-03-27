const Message = require("../models/Message");
const User = require("../models/User");
const checkAuth = require("./checkAuth.socket");
const Request = require("../models/Request");
const Friend = require("../models/Friend");
const Conversation = require("../models/conversation")
const { generateKey } = require("../utils/utils");

module.exports = (io) => {
  
  io.use(checkAuth(io))

  io.on("connection", (socket) => {      

    socket.join(socket.user.toString())

      socket.on("send-request", async (data) => {
        const from = await User.findById(socket.user)
        const to = await User.findById(data.to)

        const key = generateKey(from._id, to._id)
        const duplicate = await Request.findOne({key: key})
        if(duplicate){
          return io.to(from._id.toString()).emit("request-already-sent", {
            from: from.username,
            to: to.username
          })
        }

        const request = new Request({
          from: from._id,
          to: to._id,
          key: key
        })
        await request.save()

        io.to(to._id.toString()).emit("request-received", {
          from: from.username,
          to: to.username
        })

        io.to(from._id.toString()).emit("request-sent", {
          from: from.username,
          to: to.username
        })

        console.log("User", from.username, "sent a request to", to.username)
      })

      socket.on("accept-request", async (data) => {
        const request = await Request.findOne({key: data.key}).populate("from to")
        console.log(request)
        if(!request) return io.to(socket.user.toString()).emit("request-not-found", {
          from: request.from.username,
          to: request.to.username
        })
        request.status = "accepted"
        await request.save()

        const friend = new Friend({
          participants: [request.from, request.to],
          key: request.key
        })
        await friend.save()

        io.to(request.from._id.toString()).emit("request-accepted", {
          from: request.from.username,
          to: request.to.username
        })
        console.log("User", request.from.username, "accepted a request from", request.to.username)
      })

      socket.on("new-message", async (data) => {
        const {friendId, msg} = data;

        const friendExist = await User.findById(friendId);

        if(!friendExist){
          return socket.emit("fail-send-message", {
            message: "Friend not found"
          })
        }

        const key = generateKey(socket.user, friendId)

        const message = new Message({
          sender: socket.user,
          receiver: friendId,
          text: msg,
          key
        })
        await message.save()

        const isConversationExist = await Conversation.findOne({key: key})
        if(!isConversationExist){
          const conversation = new Conversation({
            participants: [socket.user, friendId],
            key: key,
            lastMessage: message.text
          })
          await conversation.save()
        }else{
          isConversationExist.lastMessage = message.text
          await isConversationExist.save()
        }

        io.to(socket.user.toString()).emit("update-chat-sender", message)
        io.to(friendId.toString()).emit("update-chat-receiver", message)
      })

      socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
      });
  });
};
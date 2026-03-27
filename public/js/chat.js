import NotificationService from "../notification/notification.js";
import { formatDateWithTime } from "../utils/utils.js";

function sendMessage() {
    document.addEventListener("DOMContentLoaded", () => {
        const messageInput = document.querySelector(".message-input");
        const sendBtn = document.querySelector(".send-btn");

        if (!messageInput || !sendBtn) {
            console.error("Elements not found in DOM");
            return;
        }

        const sentMessage = () => {
            const msg = messageInput.value;
            if (!msg.trim()) {
                return NotificationService.show({
                    title: "Error",
                    message: "Please enter a message",
                    icon: "ri-error-warning-line",
                    duration: 5000,
                    meta: null,
                    url: "#",
                });
            }

            const friendId = document.querySelector("main").dataset.friendid;
            socket.emit("new-message", { friendId, msg });
            messageInput.value = "";
        };

        sendBtn.addEventListener("click", sentMessage);

        messageInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                sentMessage();
            }
        });
    });
}

function sendMessageUpdate() {
    console.log("SEND MESSAGE FUNCTION RUN>>>>>>>")
    socket.on("update-chat-sender", (message) => {
        showMessageUI(message)
    })
}

function receiverMessageUpdate() {
    console.log("RECEIVE MESSAGE FUNCTION RUN>>>>>>>")

    socket.on("update-chat-receiver", (message) => {
        showMessageUI(message)
    })
}


function showMessageUI(message) {
    console.log("SHOW MESSAGE UI FUNCTION RUN>>>>>>>")
    const messageContainer = document.querySelector(".messages-container")
    const messageDiv = document.createElement("div")

    let friendId = document.querySelector("main").dataset.friendid;
    let userId = document.querySelector("main").dataset.userid;

    console.log(message.sender, userId)

    messageDiv.className = `flex w-full ${message.sender.toString() === userId ? 'justify-end' : 'justify-start'}`
    messageDiv.innerHTML = `
        <div class="w-fit max-w-[60%]">
            <div class="bg-[#111] border border-white/5 rounded-2xl rounded-bl-none px-5 py-3 text-sm text-white/70 wrap-break-word">
                ${message.text}
            </div>
            <div class="text-[10px] flex text-white/40 mt-2 ${message.sender.toString() === userId ? 'justify-end' : 'justify-start'}">
                ${formatDateWithTime(message.createdAt)}
            </div>
        </div>
    `

    messageContainer.appendChild(messageDiv)
    scrollChatMessages()
}

function scrollChatMessages() {
    const messageContainer = document.querySelector(".messages-container")
    messageContainer.scrollTo({
        top: messageContainer.scrollHeight,
        behavior: "smooth"
    })
}

function scrollChatMessagesOnLoad() {
    document.addEventListener("DOMContentLoaded", function () {
        scrollChatMessages()
    })
}

sendMessage()
sendMessageUpdate()
receiverMessageUpdate()
scrollChatMessagesOnLoad()
import NotificationService from "/notification/notification.js";

socket.on("request-received", (data) => {
    NotificationService.show({
        title: "Request Received",
        message: `You have received a request from ${data.from}`,
        icon: "ri-send-plane-2-line",
        color: "blue",
        duration: 5000,
        url: "/requests"
    })
})

socket.on("request-sent", (data) => {
    NotificationService.show({
        title: "Request Sent",
        message: `You have send a request to ${data.to}`,
        icon: "ri-send-plane-2-line",
        color: "blue",
        duration: 5000,
        url: "/requests"
    })
})

socket.on("request-accepted", (data) => {
    NotificationService.show({
        title: "Request Accepted",
        message: `${data.from} accepted your request`,
        icon: "ri-send-plane-2-line",
        color: "blue",
        duration: 5000,
        url: "/requests"
    })
})

socket.on("request-rejected", (data) => {
    NotificationService.show({
        title: "Request Rejected",
        message: `You have rejected a request from ${data.from}`,
        icon: "ri-send-plane-2-line",
        color: "red",
        duration: 5000,
        url: "/requests"
    })
})

socket.on("request-already-sent", (data) => {
    NotificationService.show({
        title: "Request Already Sent",
        message: `You have already sent a request to ${data.to}`,
        icon: "ri-send-plane-2-line",
        color: "red",
        duration: 5000,
        url: "/requests"
    })
})

socket.on("message-received", (data)=>{
    NotificationService.show({
        title: "Message Received",
        message: data.message,
        icon: "ri-send-plane-2-line",
        color: "blue",
        duration: 5000,
        url: "/requests"
    })
})

socket.on("fail-send-message", (date)=>{
    NotificationService.show({
        title: "Fail Send Message",
        message: date.message,
        icon: "ri-send-plane-2-line",
        color: "red",
        duration: 5000,
        url: "/requests"
    })
})
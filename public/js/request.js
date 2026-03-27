import NotificationService from "../notification/notification.js";

const requestActions = document.querySelector(".request-actions")
const requestStatus = requestActions.querySelector(".request-status")
const normalActions = requestActions.querySelector(".normalAction")


function acceptRequest(key){
    socket.emit("accept-request", { key })
}

function rejectRequest(key){
    socket.emit("reject-request", { key })
}


document.querySelectorAll(".accept-request").forEach(button => {
    button.addEventListener("click", (e) => {
        console.log("Clicked")
        const key = e.target.closest(".incoming-request-card").dataset.requestKey;
        console.log(key)
        if(!key) return NotificationService.show({
            title: "Error",
            message: "Something went wrong.",
        })

        normalActions.classList.remove("flex")
        normalActions.classList.add("hidden")
        requestStatus.classList.remove("hidden")
        requestStatus.classList.add("flex")
        acceptRequest(key)
    })
})

document.querySelectorAll(".reject-request").forEach(button => {
    button.addEventListener("click", (e) => {
        const key = e.target.closest(".incoming-request-card").dataset.requestKey;
        if(!key) return NotificationService.show({
            title: "Error",
            message: "Something went wrong.",
        })
        rejectRequest(key)
    })
})
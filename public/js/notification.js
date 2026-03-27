const successNotification = document.querySelector(".success-notification")
const failNotification = document.querySelector(".fail-notification")
const notificationCon = document.querySelector(".notification")
const cancelBtns = document.querySelectorAll("button")


const timeout = setTimeout(() => {
    notificationCon.style.right = "-100%"
}, 2000);

cancelBtns.forEach(b=>{
    b.addEventListener("click", function(e){
        notificationCon.style.right = "-100%"
    })
})

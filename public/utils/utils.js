function formatDateWithTime(rawDate){
    let date = new Date(rawDate)
    let filteredDate = date.toLocaleString('default', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: 'numeric' })
    return filteredDate;
}

const sendRequest = () => {
  const userContainer = document.querySelector(".user-container")

  userContainer.addEventListener("click", function (e) {
    const elem = e.target.closest(".send-request-btn")
    const userId = elem.getAttribute("data-user-id")
    elem.innerHTML = "Sent"
    elem.style.color = "white"
    elem.style.backgroundColor = "#262626"
    if(!elem || !userId) return;
    socket.emit("send-request", {
      to: userId
    })
  })
}
export {formatDateWithTime, sendRequest}
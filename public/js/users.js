const fetchUsers = async () => {
  const searchInput = document.querySelector(".search-inp");
  const userContainer = document.querySelector(".user-container");

  let timeout;

  searchInput.addEventListener("input", async (e) => {
    clearTimeout(timeout);

    timeout = setTimeout(async () => {
      const searchValue = e.target.value.trim();

      if (!searchValue) {
        userContainer.innerHTML = `
          <div class="h-full w-full flex items-center justify-center text-white/50">
            No Users Found.
          </div>
        `;
        return;
      }

      const request = await fetch(
        `/api/users?q=${searchValue}`,
        { method: "POST" }
      );

      const response = await request.json();

      userContainer.innerHTML = "";

      if (!response?.length) {
        userContainer.innerHTML = `
          <div class="h-full w-full flex items-center justify-center text-white/50">
            No Users Found.
          </div>
        `;
        return;
      }

      for (const user of response) {
        userContainer.innerHTML += userHTML(user.username, user._id, user.profilePic.url);
      }
    }, 300);
  });
}

const userHTML = (username, id, url) => {
    return `<div class="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition">
          <div class="flex items-center gap-4">
            <img src="${url}" class="w-14 h-14 rounded-full">
            <div>
              <h3 class="font-semibold text-white">${username}</h3>
            </div>
          </div>
          <button data-user-id="${id}" class="send-request-btn bg-white text-black px-5 py-2 rounded-lg text-sm font-semibold">
            Send Request
          </button>
        </div>`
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


sendRequest()
fetchUsers()
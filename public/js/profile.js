const form = document.querySelector("form")
const fileInp = document.querySelector("input[type='file']")
const profilePic = document.querySelector(".profilePic")


profilePic.addEventListener("click", function () {
    fileInp.click()
})

fileInp.addEventListener("change", function () {
    form.submit()
})
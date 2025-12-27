const toggleButton = document.querySelector("button")
const body = document.querySelector("body")

function ToggleMode() {
  body.classList.toggle("dark")

}



toggleButton.addEventListener("click", ToggleMode)
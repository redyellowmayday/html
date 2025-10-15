
const mainTitle = document.querySelector("#main-title");
const myButton = document.querySelector("#my-button");

myButton.addEventListener("click", function() {
    mainTitle.textContent= "Ну привет";
});
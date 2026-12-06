let darkButton = document.querySelector(".dark");

darkButton.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        darkButton.innerHTML = "Light Mode";
    }
    else {
        darkButton.innerHTML = "Dark Mode";
    }

});

let buyButtons = document.querySelectorAll(".buy");

buyButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        alert("This service is currently unavailable.");
    });
});
// Food ordering buttons
const orderButtons = document.querySelectorAll(".food-card button");

orderButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const foodName = this.parentElement.querySelector("h3").textContent;
        alert("Thank you! Your " + foodName + " order has been received.");
    });
});

// Contact form
const contactForm = document.querySelector(".contact form");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Thank you for contacting FoodieHub!");
    contactForm.reset();
});
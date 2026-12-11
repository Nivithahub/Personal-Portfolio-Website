// Toggle mobile menu
function toggleMenu() {
    const navLinks = document.getElementById("navLinks");

    navLinks.classList.toggle("active");
}

// Close menu after clicking a link
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function(item) {
    item.addEventListener("click", function() {
        document.getElementById("navLinks")
            .classList.remove("active");
    });
});

// Contact form
document.getElementById("contactForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Thank you! Your message has been submitted.");

        this.reset();
    });
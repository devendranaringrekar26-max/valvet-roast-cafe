
/* =================================
   1. MOBILE NAVIGATION MENU
================================= */

// Get menu button
const menuToggle = document.getElementById("menuToggle");

// Get navigation links
const navLinks = document.getElementById("navLinks");

// Open and close menu
menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    // Update accessibility status
    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close menu after clicking a link
const links = navLinks.querySelectorAll("a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        menuToggle.textContent = "☰";

    });

});


/* =================================
   2. ENQUIRY FORM VALIDATION
================================= */

// Select enquiry form
const form = document.getElementById("enquiryForm");

// Select message area
const formMessage = document.getElementById("formMessage");


// Listen for form submission
form.addEventListener("submit", function (event) {

    // Prevent page refresh
    event.preventDefault();

    // Get user information
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const message = document.getElementById("message").value.trim();


    // Check empty fields
    if (
        name === "" ||
        email === "" ||
        phone === "" ||
        message === ""
    ) {

        formMessage.textContent =
            "Please fill in all fields.";

        return;

    }


    // Check phone number
    const phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(phone)) {

        formMessage.textContent =
            "Please enter a valid 10-digit phone number.";

        return;

    }


    // Check name length
    if (name.length < 2) {

        formMessage.textContent =
            "Please enter a valid name.";

        return;

    }


    // Display success message
    formMessage.textContent =
        "Thank you, " + name +
        "! Your enquiry has been received.";

    
    // Reset form fields
    form.reset();

});

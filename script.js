
// Select the enquiry form
const form = document.getElementById("enquiryForm");

// Listen for form submission
form.addEventListener("submit", function(event) {

    // Stop the page from refreshing
    event.preventDefault();

    // Get values from input fields
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const message = document.getElementById("message").value.trim();

    // Select the message paragraph
    const formMessage = document.getElementById("formMessage");


    // Check empty fields
    if (name === "" || email === "" ||
        phone === "" || message === "") {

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


    // Show success message
    formMessage.textContent =
        "Thank you! Your enquiry was submitted successfully.";


    // Clear the form
    form.reset();

});

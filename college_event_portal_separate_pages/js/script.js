// Mobile navigation menu
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
        navLinks.classList.toggle("show");
    });
}

// Close mobile menu after choosing a page
const navigationItems = document.querySelectorAll(".nav-links a");
navigationItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks.classList.remove("show");
    });
});

// Show the current year in the footer
const yearElement = document.getElementById("year");
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Registration form: this is a front-end demo, not database storage
const registrationForm = document.getElementById("registrationForm");
if (registrationForm) {
    const eventSelect = document.getElementById("eventSelect");
    const formMessage = document.getElementById("formMessage");

    // Read an event name from the URL if the user clicked Register on an event
    const parameters = new URLSearchParams(window.location.search);
    const chosenEvent = parameters.get("event");
    if (chosenEvent && eventSelect) {
        eventSelect.value = chosenEvent;
    }

    registrationForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const studentName = document.getElementById("studentName").value.trim();
        const studentEmail = document.getElementById("studentEmail").value.trim();
        const selectedEvent = eventSelect.value;

        if (studentName === "" || studentEmail === "" || selectedEvent === "") {
            formMessage.textContent = "Please complete all fields.";
            return;
        }

        formMessage.textContent = "Thank you, " + studentName +
            "! Your registration for " + selectedEvent + " has been received.";
        registrationForm.reset();
    });
}

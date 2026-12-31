/* RELAYO - Main JavaScript */

// Wait for the page to load
document.addEventListener("DOMContentLoaded", function () {

    // Welcome message in the browser console
    console.log("Welcome to RELAYO!");

    // Smooth navigation
    const navigationLinks = document.querySelectorAll("nav a");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {
            console.log("Navigation clicked:", link.textContent);
        });

    });

});

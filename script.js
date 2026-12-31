/* RELAYO - Main JavaScript */

document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to RELAYO!");

    // Scroll reveal animation
    const sections = document.querySelectorAll("main section");

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    }, {
        threshold: 0.15
    });

    sections.forEach(function (section) {
        section.classList.add("reveal");
        observer.observe(section);
    });

});

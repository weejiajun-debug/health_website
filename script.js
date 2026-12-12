
"use strict";

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    // Stop if the navigation elements do not exist
    if (!menuToggle || !navLinks) {
        return;
    }

    // Open or close the mobile navigation
    function setMenuState(isOpen) {
        navLinks.classList.toggle("is-open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    }

    menuToggle.addEventListener("click", () => {
        const isOpen =
            menuToggle.getAttribute("aria-expanded") === "true";

        setMenuState(!isOpen);
    });

    // Close the menu after a navigation link is selected
    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            setMenuState(false);
        });
    });

    // Close the menu when Escape is pressed
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
            setMenuState(false);
            menuToggle.focus();
        }
    });

    // Close the menu when the user clicks outside it
    document.addEventListener("click", (event) => {
        const clickedInsideNavigation =
            navLinks.contains(event.target) ||
            menuToggle.contains(event.target);

        if (!clickedInsideNavigation) {
            setMenuState(false);
        }
    });

    // Close the mobile menu when returning to desktop layout
    window.addEventListener("resize", () => {
        if (window.innerWidth > 1000) {
            setMenuState(false);
        }
    });
});

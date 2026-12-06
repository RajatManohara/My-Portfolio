"use strict";

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.getElementById("site-links");
const mobileLayout = window.matchMedia("(max-width: 42rem)");

function setMenuOpen(isOpen) {
    menuButton.setAttribute("aria-expanded", String(isOpen));
    navLinks.hidden = mobileLayout.matches && !isOpen;
}

function syncNavigation() {
    const focusInMenu = navLinks.contains(document.activeElement);
    const focusOnButton = document.activeElement === menuButton;

    menuButton.hidden = !mobileLayout.matches;
    setMenuOpen(false);

    if (mobileLayout.matches && focusInMenu) menuButton.focus();
    if (!mobileLayout.matches && focusOnButton) navLinks.querySelector("a").focus();
}

menuButton.addEventListener("click", () => {
    setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

navLinks.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || !mobileLayout.matches || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const section = document.getElementById(link.hash.slice(1));
    section.setAttribute("tabindex", "-1");
    section.focus({ preventScroll: true });
    setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || menuButton.getAttribute("aria-expanded") !== "true") return;

    setMenuOpen(false);
    menuButton.focus();
});

mobileLayout.addEventListener("change", syncNavigation);
syncNavigation();

document.getElementById("year").textContent = new Date().getFullYear();

/* ========================================
   MONNT OFFICIAL
   Main Application Controller
======================================== */

(() => {
  "use strict";

  const body = document.body;

  const menuToggle = document.querySelector(".menu-toggle");
  const drawer = document.querySelector(".drawer");
  const backdrop = document.querySelector(".drawer-backdrop");

  if (!menuToggle || !drawer || !backdrop) {
    return;
  }

  const isMenuOpen = () =>
    body.classList.contains("menu-open");

  function openMenu() {
    body.classList.add("menu-open");

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");

    drawer.setAttribute("aria-hidden", "false");
    backdrop.setAttribute("aria-hidden", "false");
  }

  function closeMenu() {
    body.classList.remove("menu-open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");

    drawer.setAttribute("aria-hidden", "true");
    backdrop.setAttribute("aria-hidden", "true");
  }

  function toggleMenu() {
    if (isMenuOpen()) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  // Menu button
  menuToggle.addEventListener("click", toggleMenu);

  // Backdrop
  backdrop.addEventListener("click", closeMenu);

  // Close when clicking a drawer link
  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isMenuOpen()) {
      closeMenu();
      menuToggle.focus();
    }
  });

  // Close menu when returning to desktop layout
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && isMenuOpen()) {
      closeMenu();
    }
  });

  // Initial state
  closeMenu();

})();

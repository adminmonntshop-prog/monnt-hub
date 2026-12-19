/* ========================================
   MONNT OFFICIAL
   Mobile Navigation Controller
======================================== */

(() => {
  "use strict";

  const menuToggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("drawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const drawerClose = document.getElementById("drawerClose");

  if (!menuToggle || !drawer || !drawerBackdrop || !drawerClose) {
    return;
  }

  const body = document.body;

  function openMenu() {
    body.classList.add("menu-open");

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation menu");

    drawer.setAttribute("aria-hidden", "false");
    drawerBackdrop.setAttribute("aria-hidden", "false");

    drawerClose.focus();
  }

  function closeMenu() {
    body.classList.remove("menu-open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");

    drawer.setAttribute("aria-hidden", "true");
    drawerBackdrop.setAttribute("aria-hidden", "true");
  }

  function toggleMenu() {
    const isOpen = body.classList.contains("menu-open");

    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  // Open menu
  menuToggle.addEventListener("click", toggleMenu);

  // Close button
  drawerClose.addEventListener("click", () => {
    closeMenu();
    menuToggle.focus();
  });

  // Close when clicking backdrop
  drawerBackdrop.addEventListener("click", () => {
    closeMenu();
    menuToggle.focus();
  });

  // Close when clicking navigation links
  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close with Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && body.classList.contains("menu-open")) {
      closeMenu();
      menuToggle.focus();
    }
  });

  // Initial state
  closeMenu();

})();

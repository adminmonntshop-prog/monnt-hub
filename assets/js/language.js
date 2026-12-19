/* ========================================
   MONNT OFFICIAL
   Language Controller
======================================== */

(() => {
  "use strict";

  const LANGUAGE_COOKIE = "monnt_lang";
  const COOKIE_DAYS = 365;

  function getCurrentLanguage() {
    const path = window.location.pathname;

    if (path.startsWith("/th/")) return "th";
    if (path.startsWith("/en/")) return "en";

    return "en";
  }

  function saveLanguage(language) {
    const maxAge = COOKIE_DAYS * 24 * 60 * 60;

    document.cookie =
      `${LANGUAGE_COOKIE}=${language}; ` +
      `Max-Age=${maxAge}; Path=/; SameSite=Lax; Secure`;
  }

  function getTargetPath(language) {
    let path = window.location.pathname;

    if (path.startsWith("/en/")) {
      path = path.replace(/^\/en\//, `/${language}/`);
    } else if (path.startsWith("/th/")) {
      path = path.replace(/^\/th\//, `/${language}/`);
    } else {
      path = `/${language}/`;
    }

    return path;
  }

  function switchLanguage() {
    const currentLanguage = getCurrentLanguage();
    const targetLanguage =
      currentLanguage === "en" ? "th" : "en";

    saveLanguage(targetLanguage);

    const targetPath = getTargetPath(targetLanguage);

    window.location.href =
      targetPath +
      window.location.search +
      window.location.hash;
  }

  function initializeLanguage() {
    const langToggle = document.getElementById("langToggle");

    if (!langToggle) return;

    const currentLanguage = getCurrentLanguage();

    langToggle.textContent =
      currentLanguage === "en" ? "TH" : "EN";

    langToggle.addEventListener("click", switchLanguage);
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initializeLanguage
    );
  } else {
    initializeLanguage();
  }
})();

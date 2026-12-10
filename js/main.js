/* The Perfect Solution — site behavior (no dependencies) */
(function () {
  "use strict";
  var S = window.SITE || {};

  /* ---------- Fill contact details from site-config.js ---------- */
  function setAll(selector, fn) {
    document.querySelectorAll(selector).forEach(fn);
  }
  setAll("[data-phone]", function (el) { el.textContent = S.phone; el.setAttribute("href", "tel:" + S.phoneHref); });
  setAll("[data-email]", function (el) { el.textContent = S.email; el.setAttribute("href", "mailto:" + S.email); });
  setAll("[data-phone-href]", function (el) { el.setAttribute("href", "tel:" + S.phoneHref); });
  setAll("[data-phone-text]", function (el) { el.textContent = S.phone; });
  setAll("[data-email-href]", function (el) { el.setAttribute("href", "mailto:" + S.email); });
  setAll("[data-email-text]", function (el) { el.textContent = S.email; });
  setAll("[data-portal]", function (el) { el.setAttribute("href", S.portalUrl || "contact.html"); if (S.portalUrl && S.portalUrl !== "contact.html") { el.setAttribute("target", "_blank"); el.setAttribute("rel", "noopener"); } });
  /* Portal buttons open the client intake form, so label them that way */
  setAll("[data-portal]", function (el) {
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) { n.nodeValue = n.nodeValue.replace("Client Portal", "Start Intake").replace(/\bPortal\b/, "Intake"); }
    el.setAttribute("aria-label", "Start client intake form");
  });
  setAll("[data-book]", function (el) { el.setAttribute("href", S.bookingUrl || "contact.html"); });
  setAll("[data-city]", function (el) { el.textContent = (S.city && S.city.charAt(0) !== "[") ? S.city + ", " + S.state : S.state; });
  setAll("[data-owner]", function (el) { el.textContent = S.ownerName; });
  setAll("[data-owner-full]", function (el) { el.textContent = S.ownerFullName; });

  var socials = S.social || {};
  setAll("[data-social]", function (el) {
    var key = el.getAttribute("data-social");
    var url = socials[key];
    if (url) { el.setAttribute("href", url); } else { el.remove(); }
  });

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");
  if (toggle && menu) {
    function closeMenu() {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    }
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
    document.addEventListener("click", function (e) {
      if (!menu.contains(e.target) && !toggle.contains(e.target)) closeMenu();
    });
    menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  }

  /* ---------- Mark current page in nav ---------- */
  var path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-menu a, .footer-grid a").forEach(function (a) {
    var href = a.getAttribute("href");
    if (href === path || (path === "" && href === "index.html")) a.setAttribute("aria-current", "page");
  });

  /* ---------- Footer year ---------- */
  setAll("[data-year]", function (el) { el.textContent = new Date().getFullYear(); });
})();

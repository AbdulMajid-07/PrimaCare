/* ==========================================================================
   Prima Care Hospital — Interaction Script
   ========================================================================== */
(function () {
  "use strict";

  // Current year in footer
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Min date for appointment date picker (today)
  var dateInput = document.getElementById("date");
  if (dateInput) {
    var today = new Date();
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    dateInput.min = today.toISOString().split("T")[0];
  }

  // ---------- Mobile navigation ----------
  var navToggle = document.getElementById("nav-toggle");
  var navList = document.getElementById("nav-list");
  var mainNav = document.querySelector(".main-nav");

  if (navToggle && navList && mainNav) {
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", !expanded);
      navList.classList.toggle("open");
      mainNav.classList.toggle("open");
    });

    navList.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navToggle.setAttribute("aria-expanded", "false");
        navList.classList.remove("open");
        mainNav.classList.remove("open");
      });
    });
  }

  // ---------- Header scroll state ----------
  var header = document.getElementById("header");
  window.addEventListener("scroll", function () {
    var scroll = window.pageYOffset || document.documentElement.scrollTop;
    if (header) {
      if (scroll > 40) header.classList.add("scrolled");
      else header.classList.remove("scrolled");
    }
  });

  // ---------- Reveal-on-scroll animations ----------
  var revealEls = document.querySelectorAll(".reveal");
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
  );
  revealEls.forEach(function (el) { observer.observe(el); });

  // ---------- Appointment form ----------
  // Paste your form service URL (e.g. from Formspree) between the quotes.
  var FORM_ENDPOINT = "";
  var form = document.getElementById("appt-form");
  var submitBtn = document.getElementById("appt-submit");
  var messageEl = document.getElementById("form-message");

  function show(type, text) {
    messageEl.className = "form-message " + type;
    messageEl.textContent = text;
    messageEl.style.display = "block";
  }
  var FAILED = "Your request was NOT sent. Please call +91 73910 91090.";

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      if (!FORM_ENDPOINT) { show("error", FAILED); return; }
      submitBtn.disabled = true;
      fetch(FORM_ENDPOINT, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (res) {
          if (!res.ok) throw new Error(res.status);
          form.reset();
          show("success", "Request sent. It is not booked until our team calls you to confirm.");
        })
        .catch(function () { show("error", FAILED); })
        .then(function () { submitBtn.disabled = false; });
    });
  }
})();

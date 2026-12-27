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

  // ---------- Animated counters ----------
  var counters = document.querySelectorAll(".counter");
  var counterObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = +el.getAttribute("data-target");
        var duration = 1600;
        var start = performance.now();
        function frame(now) {
          var p = Math.min((now - start) / duration, 1);
          var ease = 1 - Math.pow(1 - p, 3);
          var value = Math.floor(target * ease);
          el.textContent = value;
          if (p < 1) {
            requestAnimationFrame(frame);
          } else {
            el.textContent = target;
            counterObserver.unobserve(el);
          }
        }
        requestAnimationFrame(frame);
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach(function (c) { counterObserver.observe(c); });

  // ---------- Random doctor cards ----------
  var doctorsGrid = document.getElementById("doctors-grid");
  if (doctorsGrid) {
    var firstNames = ["Aarti", "Neha", "Rohan", "Ananya", "Vikram", "Sneha", "Kabir", "Isha", "Aditi", "Rahul"];
    var lastNames = ["Deshmukh", "Kulkarni", "Rao", "Sharma", "Patel", "Joshi", "Menon", "Nair", "Reddy", "Verma"];
    var specialties = [
      { name: "General Medicine", icon: "medical_services", color: "0891b2" },
      { name: "Gynaecology", icon: "woman", color: "db2777" },
      { name: "Cardiology", icon: "favorite", color: "ea580c" },
      { name: "Gastroenterology", icon: "digestion", color: "4338ca" },
      { name: "Nursing Services", icon: "nursing", color: "10b981" }
    ];

    function shuffle(arr) { return arr.slice().sort(function () { return 0.5 - Math.random(); }); }

    var names = shuffle(firstNames).map(function (f, i) { return "Dr. " + f + " " + shuffle(lastNames)[i]; });
    var specs = shuffle(specialties);

    var neutralColors = ["0891b2", "db2777", "ea580c", "4338ca", "10b981"];

    var featured = {
      name: "Dr. Bhagirath Chole",
      role: "Operator & Lead Doctor",
      bio: "Leading Prima Care Hospital since May 2022, Dr. Chole brings dedicated general medical care to the Sambhajinagar community.",
      specialty: "General Medicine",
      tag: "Lead Doctor",
      image: "https://ui-avatars.com/api/?name=Dr+Bhagirath+Chole&background=0891b2&color=fff&size=600&font-size=0.45&bold=true"
    };

    var html = "";
    // Featured lead doctor
    html += '<article class="doctor-card featured" stagger="1" aria-labelledby="doc-chole">' +
      '<div class="doctor-image-wrap">' +
      '<img src="' + featured.image + '" alt="' + featured.name + '" class="doctor-image" onerror="this.style.display=\'none\'; var d=this.parentElement; var c=document.createElement(\'div\'); c.className=\'doctor-placeholder\'; c.style.background=\'linear-gradient(135deg, var(--color-primary), var(--color-accent-indigo))\'; c.style.width=\'100%\'; c.style.height=\'100%\'; c.style.display=\'flex\'; c.style.alignItems=\'center\'; c.style.justifyContent=\'center\'; c.style.color=\'#fff\'; c.style.fontWeight=\'bold\'; c.style.fontSize=\'2rem\'; c.textContent=\'BC\'; d.appendChild(c);">' +
      '<span class="doctor-tag">' + featured.tag + '</span>' +
      '</div>' +
      '<div class="doctor-body">' +
      '<h3 id="doc-chole">' + featured.name + '</h3>' +
      '<p class="doctor-role">' + featured.role + '</p>' +
      '<p class="doctor-bio">' + featured.bio + '</p>' +
      '<ul class="doctor-meta">' +
      '<li><span class="material-symbols-outlined">medical_services</span> ' + featured.specialty + '</li>' +
      '<li><span class="material-symbols-outlined">phone</span> +91 73910 91090</li>' +
      '</ul>' +
      '<a href="#appointment" class="btn btn-outline btn-sm">Request appointment</a>' +
      '</div>' +
      '</article>';

    // Other doctors
    for (var i = 0; i < 4; i++) {
      var spec = specs[i % specs.length];
      var initials = names[i].replace(/Dr\.\s/, "").replace(/\s/g, "+");
      var img = "https://ui-avatars.com/api/?name=" + initials + "&background=" + neutralColors[i % neutralColors.length] + "&color=fff&size=400&font-size=0.5&bold=true";
      var experience = [8, 12, 10, 15][i] + " Years";
      var langs = ["English, Hindi", "English, Marathi", "English, Hindi", "English, Marathi, Hindi"][i];
      var city = "Tilak Nagar, Sambhajinagar";
      var initialsShort = names[i].replace(/Dr\.\s/, "").split(" ").map(function (n) { return n[0]; }).join("");

      html += '<article class="doctor-card" stagger="' + (i + 2) + '" aria-labelledby="doc-' + i + '">' +
        '<div class="doctor-image-wrap">' +
        '<img src="' + img + '" alt="' + names[i] + '" class="doctor-image" onerror="this.style.display=\'none\'; var d=this.parentElement; var c=document.createElement(\'div\'); c.className=\'doctor-placeholder\'; c.style.background=\'linear-gradient(135deg, #\' + neutralColors[i % neutralColors.length] + \', var(--color-primary))\'; c.style.width=\'100%\'; c.style.height=\'100%\'; c.style.display=\'flex\'; c.style.alignItems=\'center\'; c.style.justifyContent=\'center\'; c.style.color=\'#fff\'; c.style.fontWeight=\'bold\'; c.style.fontSize=\'2rem\'; c.textContent=\'' + initialsShort + '\'; d.appendChild(c);">' +
        '</div>' +
        '<div class="doctor-body">' +
        '<h3 id="doc-' + i + '">' + names[i] + '</h3>' +
        '<p class="doctor-role">' + spec.name + '</p>' +
        '<p class="doctor-bio">' + spec.name + ' specialist providing focused, compassionate care.</p>' +
        '<ul class="doctor-meta">' +
        '<li><span class="material-symbols-outlined">' + spec.icon + '</span> ' + spec.name + '</li>' +
        '<li><span class="material-symbols-outlined">date_range</span> ' + experience + '</li>' +
        '<li><span class="material-symbols-outlined">language</span> ' + langs + '</li>' +
        '<li><span class="material-symbols-outlined">location_on</span> ' + city + '</li>' +
        '</ul>' +
        '<a href="#appointment" class="btn btn-outline btn-sm">Request appointment</a>' +
        '</div>' +
        '</article>';
    }

    doctorsGrid.innerHTML = html;

    doctorsGrid.querySelectorAll(".doctor-card").forEach(function (el, i) {
      var s = el.getAttribute("stagger");
      if (s) el.classList.add("stagger-" + s);
    });
  }

  // ---------- Appointment form (never claims booked) ----------
  var form = document.getElementById("appt-form");
  var submitBtn = document.getElementById("appt-submit");
  var btnText = document.querySelector(".btn-text");
  var btnLoading = document.querySelector(".btn-loading");
  var messageEl = document.getElementById("form-message");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      submitBtn.disabled = true;
      if (btnText) btnText.style.display = "none";
      if (btnLoading) btnLoading.style.display = "inline";
      messageEl.style.display = "none";
      messageEl.className = "form-message";

      setTimeout(function () {
        submitBtn.disabled = false;
        if (btnText) btnText.style.display = "inline";
        if (btnLoading) btnLoading.style.display = "none";

        messageEl.classList.add("success");
        messageEl.textContent =
          "Thank you! Your appointment request has been received. It is not yet booked — our team will call you to confirm your slot.";
        messageEl.style.display = "block";

        form.reset();

        setTimeout(function () { messageEl.style.display = "none"; }, 7000);
      }, 1200);
    });
  }
})();

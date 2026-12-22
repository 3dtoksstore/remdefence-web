(function () {
  "use strict";

  var STORAGE_KEY = "remdefence_lang";
  var html = document.documentElement;

  function applyLang(lang) {
    var next = lang === "tr" ? "tr" : "en";
    html.setAttribute("data-lang", next);
    html.setAttribute("lang", next);
    var btns = document.querySelectorAll("[data-lang-toggle]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].textContent = next === "en" ? "TR" : "EN";
      btns[i].setAttribute(
        "aria-label",
        next === "en" ? "Switch language to Turkish" : "Dili İngilizceye çevir"
      );
    }
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (err) {
      // Storage may be unavailable in strict private browsing modes.
    }
  }

  function detectInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var qLang = (params.get("lang") || "").toLowerCase();
      if (qLang === "tr" || qLang === "en") return qLang;
    } catch (err) {
      // Ignore URL parsing errors.
    }
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "tr" || saved === "en") return saved;
    } catch (err) {
      // Storage may be unavailable.
    }
    var navLang = ((navigator.language || navigator.userLanguage || "") + "").toLowerCase();
    return navLang.indexOf("tr") === 0 ? "tr" : "en";
  }

  applyLang(detectInitialLang());

  var toggles = document.querySelectorAll("[data-lang-toggle]");
  for (var t = 0; t < toggles.length; t++) {
    toggles[t].addEventListener("click", function () {
      var current = html.getAttribute("data-lang") === "tr" ? "tr" : "en";
      applyLang(current === "en" ? "tr" : "en");
    });
  }

  var reveals = document.querySelectorAll(".reveal");
  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduceMotion && "IntersectionObserver" in window && reveals.length > 0) {
    html.classList.add("js-reveal");
    var observer = new IntersectionObserver(
      function (entries) {
        for (var e = 0; e < entries.length; e++) {
          if (entries[e].isIntersecting) {
            entries[e].target.classList.add("is-visible");
            observer.unobserve(entries[e].target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
    );
    for (var k = 0; k < reveals.length; k++) {
      observer.observe(reveals[k]);
    }
  }
})();

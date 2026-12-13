/* UI: typed role line, scroll reveal, active nav. No dependencies. */
(function () {
  "use strict";

  /* ---------- typed role line ---------- */
  var roleEl = document.getElementById("role");
  var ROLES = ["Front-end Developer", "Web Developer", "Learning data analysis", "Arabic \u21c4 English review"];
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (roleEl && !reduce) {
    var idx = 0, pos = 0, deleting = false;
    (function tick() {
      var word = ROLES[idx];
      pos += deleting ? -1 : 1;
      roleEl.textContent = word.slice(0, pos);
      var delay = deleting ? 34 : 62;
      if (!deleting && pos === word.length) { deleting = true; delay = 1700; }
      else if (deleting && pos === 0) { deleting = false; idx = (idx + 1) % ROLES.length; delay = 260; }
      setTimeout(tick, delay);
    })();
  }

  /* ---------- reveal ---------- */
  var items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    for (var i = 0; i < items.length; i++) items[i].classList.add("in");
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    for (var j = 0; j < items.length; j++) io.observe(items[j]);
  }

  /* ---------- active nav ---------- */
  var links = [].slice.call(document.querySelectorAll(".site-nav a"));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute("href")); }).filter(Boolean);
  if (sections.length && "IntersectionObserver" in window) {
    var nav = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { nav.observe(s); });
  }
})();

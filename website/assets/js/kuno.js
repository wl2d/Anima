/* Kuno — kleine Interaktionen. Kein Framework, keine externen Abhaengigkeiten. */
(function () {
  "use strict";

  // Kopfzeile bekommt beim Scrollen eine Kante
  var kopf = document.getElementById("kopf");
  if (kopf) {
    var setzeKante = function () { kopf.classList.toggle("fest", window.scrollY > 8); };
    setzeKante();
    window.addEventListener("scroll", setzeKante, { passive: true });
  }

  // Menue auf schmalen Bildschirmen
  var burger = document.querySelector(".burger");
  var hnav = document.getElementById("hnav");
  if (burger && hnav) {
    burger.addEventListener("click", function () {
      var offen = hnav.classList.toggle("offen");
      burger.setAttribute("aria-expanded", String(offen));
      burger.setAttribute("aria-label", offen ? "Menü schließen" : "Menü öffnen");
    });
  }

  // Helle und dunkle Darstellung
  var wahl = document.getElementById("themawahl");
  if (wahl) {
    wahl.addEventListener("click", function () {
      var jetzt = document.documentElement.dataset.theme;
      var dunkelSystem = window.matchMedia("(prefers-color-scheme: dark)").matches;
      var neu = jetzt ? (jetzt === "dark" ? "light" : "dark") : (dunkelSystem ? "light" : "dark");
      document.documentElement.dataset.theme = neu;
      try { localStorage.setItem("kuno-theme", neu); } catch (e) {}
    });
  }

  // Aufklappbare Fragen
  document.querySelectorAll("[data-klapp]").forEach(function (kopfEl) {
    var ziel = kopfEl.nextElementSibling;
    if (!ziel) return;
    ziel.hidden = true;
    kopfEl.setAttribute("aria-expanded", "false");
    kopfEl.addEventListener("click", function () {
      var offen = ziel.hidden;
      ziel.hidden = !offen;
      kopfEl.setAttribute("aria-expanded", String(offen));
    });
  });

  // Formulare im Prototyp: nichts absenden, sondern Hinweis zeigen
  document.querySelectorAll("form[data-attrappe]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var m = f.querySelector("[data-meldung]");
      if (m) { m.hidden = false; m.focus && m.focus(); }
    });
  });
})();

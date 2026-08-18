const NAV = [
  ["themen.html", "Themen"],
  ["material.html", "Material"],
  ["so-arbeiten-wir.html", "So arbeiten wir"],
];

const FUSS = [
  ["Inhalte", [
    ["themen.html", "Themenwelten"],
    ["reihe-gruenden.html", "Gründen und Selbstständigkeit"],
    ["material.html", "Material zum Ausdrucken"],
    ["newsletter.html", "Newsletter"],
  ]],
  ["Unternehmen", [
    ["so-arbeiten-wir.html", "So arbeiten wir"],
    ["ueber-uns.html", "Über uns"],
    ["hilfe.html", "Hilfe und Fragen"],
    ["kontakt.html", "Kontakt"],
  ]],
  ["Rechtliches", [
    ["impressum.html", "Impressum"],
    ["datenschutz.html", "Datenschutz"],
    ["agb.html", "AGB"],
    ["widerruf.html", "Widerrufsbelehrung"],
    ["barrierefreiheit.html", "Barrierefreiheit"],
    ["kuendigung.html", "Kündigung"],
  ]],
];

const KONTO_NAV = [
  ["konto.html", "Übersicht"],
  ["konto-material.html", "Meine Materialien"],
  ["konto-fristen.html", "Meine Fristen"],
  ["konto-einstellungen.html", "Einstellungen"],
];

function kopf(aktiv) {
  const links = NAV.map(([h, t]) =>
    `<a href="${h}"${h === aktiv ? ' aria-current="page"' : ""}>${t}</a>`).join("");
  return `<header class="kopf" id="kopf">
  <div class="innen">
    <a class="marke" href="index.html"><span class="pkt"></span>Kuno</a>
    <button class="burger" aria-expanded="false" aria-controls="hnav" aria-label="Menü öffnen">☰</button>
    <nav class="hnav" id="hnav">
      ${links}
      <a class="ghost" href="login.html">Anmelden</a>
      <a class="cta" href="produkt-starterpaket.html">Starterpaket · 4,90 €</a>
    </nav>
  </div>
</header>`;
}

function fuss() {
  const spalten = FUSS.map(([titel, eintraege]) => `<div>
      <h4>${titel}</h4>
      <ul>${eintraege.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul>
    </div>`).join("");
  return `<footer class="fuss">
  <div class="wrap">
    <div class="sp">
      <div>
        <a class="marke" href="index.html" style="margin-bottom:14px"><span class="pkt"></span>Kuno</a>
        <p class="klein" style="max-width:34ch">Wir erklären, wie etwas funktioniert — nicht, was
          jemand denken soll. Geprüft, mit Datum, ohne Werbung.</p>
        <a class="btn btn-g" href="newsletter.html" style="font-size:14.5px;padding:10px 20px">Newsletter abonnieren</a>
      </div>
      ${spalten}
    </div>
    <div class="unten">
      <span>© 2026 MA Lionsgroup Service GmbH</span>
      <span>Orientierung, keine Rechts- oder Steuerberatung im Einzelfall.</span>
      <button class="themawahl" id="themawahl" type="button">Darstellung wechseln</button>
    </div>
  </div>
</footer>`;
}

function kontoNav(aktiv) {
  return `<nav class="knav" aria-label="Kontobereich">
    ${KONTO_NAV.map(([h, t]) =>
      `<a href="${h}"${h === aktiv ? ' aria-current="page"' : ""}>${t}</a>`).join("")}
  </nav>`;
}

function seite({ datei, titel, beschreibung, koerper, kopfAktiv = "" }) {
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titel} — Kuno</title>
<meta name="description" content="${beschreibung}">
<meta name="color-scheme" content="light dark">
<link rel="stylesheet" href="assets/css/kuno.css">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='14' fill='%23C25508'/%3E%3C/svg%3E">
<script>
  (function(){var t=localStorage.getItem("kuno-theme");if(t)document.documentElement.dataset.theme=t;})();
</script>
</head>
<body>
<a class="skip" href="#inhalt">Zum Inhalt springen</a>
${kopf(kopfAktiv)}
<main id="inhalt">
${koerper}
</main>
${fuss()}
<script src="assets/js/kuno.js"></script>
</body>
</html>`;
}

module.exports = { seite, kontoNav, NAV, FUSS, KONTO_NAV };

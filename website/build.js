#!/usr/bin/env node
/* Kuno — Website-Generator.
   Keine Abhaengigkeiten. Erzeugt fertige HTML-Dateien, die sich lokal
   per Doppelklick oeffnen lassen.

       node build.js
*/
const fs = require("fs");
const path = require("path");

const { seite } = require("./src/layout.js");
const H = require("./src/pages-haupt.js");
const Sh = require("./src/pages-shop.js");
const K = require("./src/pages-konto.js");
const I = require("./src/pages-info.js");
const R = require("./src/pages-recht.js");

const SEITEN = [
  ["index.html", "Erklärvideos für Erwachsene", "Behörden, Steuern, Verträge — Schritt für Schritt erklärt, geprüft und mit Stand-Datum. Material zum Ausdrucken ab 4,90 €.", H.start, ""],
  ["themen.html", "Themenwelten", "Sechs Lebenslagen: Gründen, Geld, Wohnen, Gesundheit, Digitales, Vorsorge.", H.themen, "themen.html"],
  ["reihe-gruenden.html", "Gründen und Selbstständigkeit", "Zehn Themen von der ersten Prüffrage bis ins zweite Geschäftsjahr.", H.reihe, "themen.html"],
  ["thema-gewerbe-anmelden.html", "Gewerbe anmelden", "Gewerbe oder freier Beruf, zuständiges Amt, Unterlagen, Gebühr — und was nach der Anmeldung auf dich zukommt.", H.thema, "themen.html"],

  ["material.html", "Material zum Ausdrucken", "Checklisten, Vorlagen und Ausfüllhilfen. Einmal kaufen, dauerhaft behalten.", Sh.material, "material.html"],
  ["produkt-starterpaket.html", "Gründer-Starterpaket", "Sechs Blätter zur Gewerbeanmeldung plus Premiumvideo. Einmalig 4,90 €.", Sh.produkt, "material.html"],
  ["warenkorb.html", "Kasse", "Bestellung abschließen.", Sh.warenkorb, "material.html"],
  ["kaufbestaetigung.html", "Kauf bestätigt", "Dein Material liegt bereit.", Sh.bestaetigung, "material.html"],

  ["login.html", "Anmelden", "Anmeldung ohne Passwort per E-Mail-Link.", K.login, ""],
  ["login-gesendet.html", "Link geschickt", "Wir haben dir einen Anmeldelink geschickt.", K.gesendet, ""],
  ["konto.html", "Mein Bereich", "Deine Materialien, Fristen und Einstellungen.", K.konto, ""],
  ["konto-material.html", "Meine Materialien", "Alle gekauften Materialien und Videos.", K.kontoMaterial, ""],
  ["konto-fristen.html", "Meine Fristen", "Erinnerungen an das, was nach der Anmeldung folgt.", K.kontoFristen, ""],
  ["konto-einstellungen.html", "Einstellungen", "Konto, Nachrichten, Abo und Daten.", K.kontoEinstellungen, ""],

  ["so-arbeiten-wir.html", "So arbeiten wir", "Fachprüfung, Stand-Datum, keine Werbung, keine Einzelfallberatung.", I.soArbeiten, "so-arbeiten-wir.html"],
  ["ueber-uns.html", "Über uns", "Wer hinter Kuno steht und warum es das Angebot gibt.", I.ueberUns, ""],
  ["hilfe.html", "Hilfe und Fragen", "Antworten auf die häufigsten Fragen.", I.hilfe, ""],
  ["newsletter.html", "Newsletter", "Etwa einmal im Monat, wenn ein neues Thema geprüft ist.", I.newsletter, ""],
  ["kontakt.html", "Kontakt", "Fragen, Fehlermeldungen und Lizenzanfragen.", I.kontakt, ""],
  ["404.html", "Seite nicht gefunden", "Diese Seite gibt es nicht.", I.nichtGefunden, ""],

  ["impressum.html", "Impressum", "Anbieterkennzeichnung der MA Lionsgroup Service GmbH.", R.impressum, ""],
  ["datenschutz.html", "Datenschutzerklärung", "Information über die Verarbeitung personenbezogener Daten.", R.datenschutz, ""],
  ["agb.html", "AGB", "Allgemeine Geschäftsbedingungen für digitale Inhalte.", R.agb, ""],
  ["widerruf.html", "Widerrufsbelehrung", "Widerrufsrecht und Erlöschen bei digitalen Inhalten.", R.widerruf, ""],
  ["barrierefreiheit.html", "Erklärung zur Barrierefreiheit", "Stand der Zugänglichkeit und Rückmeldemöglichkeit.", R.barrierefreiheit, ""],
  ["kuendigung.html", "Vertrag kündigen", "Kündigung genauso einfach wie der Abschluss.", R.kuendigung, ""],
];

const ziel = __dirname;
let anzahl = 0;
for (const [datei, titel, beschreibung, koerper, kopfAktiv] of SEITEN) {
  const html = seite({ datei, titel, beschreibung, koerper, kopfAktiv });
  fs.writeFileSync(path.join(ziel, datei), html, "utf8");
  anzahl++;
}

/* Einfache Sitemap als Textdatei — spaeter durch echte XML-Sitemap ersetzen */
fs.writeFileSync(path.join(ziel, "seiten.txt"),
  SEITEN.map(s => s[0] + "  —  " + s[1]).join("\n") + "\n", "utf8");

console.log(anzahl + " Seiten erzeugt in " + ziel);

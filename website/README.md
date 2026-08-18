# Kuno — Website

Lokale, statische Website. Kein Server nötig, keine Abhängigkeiten, kein Framework.
Die HTML-Dateien liegen fertig im Ordner und lassen sich per Doppelklick öffnen.

## Öffnen

```bash
open index.html          # macOS
xdg-open index.html      # Linux
start index.html         # Windows
```

Alternativ mit einem kleinen Server, wenn du saubere Pfade willst:

```bash
python3 -m http.server 8000
# dann http://localhost:8000 aufrufen
```

## Ändern und neu bauen

Die HTML-Dateien werden **erzeugt**. Ändere nie eine `.html` direkt — sie wird beim nächsten Bauen
überschrieben. Inhalte liegen in `src/`:

```
src/layout.js        Kopf, Fußzeile, HTML-Gerüst — gilt für alle Seiten
src/daten.js         Themenwelten, Kapitel, Blätter, Fragen — hier stehen die Inhalte als Listen
src/svg.js           Bildwelt: Kuno-Figur und die Szenen als Vektorgrafik
src/pages-haupt.js   Start, Themenwelten, Reihe, Themenseite
src/pages-shop.js    Material, Produkt, Kasse, Bestätigung
src/pages-konto.js   Anmeldung und Kontobereich
src/pages-info.js    So arbeiten wir, Über uns, Hilfe, Newsletter, Kontakt, 404
src/pages-recht.js   Impressum, Datenschutz, AGB, Widerruf, Barrierefreiheit, Kündigung
assets/css/kuno.css  Gestaltung
assets/js/kuno.js    Menü, helle/dunkle Darstellung, Aufklapper
```

Danach:

```bash
node build.js
```

## Sichtprüfung

```bash
node screenshots.js                    # alle Seiten, Desktop und Mobil
node screenshots.js index warenkorb    # nur einzelne
```

Legt die Bilder in `screenshots/` ab und meldet Seiten, die horizontal scrollen oder
Skriptfehler werfen. Die Bilder selbst gehören nicht ins Repo — sie sind jederzeit neu erzeugbar.

Neue Seite anlegen: Baustein in einer `pages-*.js` ergänzen und in `build.js` in die Liste `SEITEN`
eintragen. Mehr ist nicht nötig — Kopf, Fußzeile und Titel entstehen automatisch.

## Was drin ist

26 Seiten:

| Bereich | Seiten |
|---|---|
| Inhalt | Start, Themenwelten, Reihe, Themenseite |
| Verkauf | Material, Produktseite, Kasse, Kaufbestätigung |
| Konto | Anmelden, Link geschickt, Übersicht, Meine Materialien, Meine Fristen, Einstellungen |
| Vertrauen | So arbeiten wir, Über uns, Hilfe, Newsletter, Kontakt |
| Recht | Impressum, Datenschutz, AGB, Widerruf, Barrierefreiheit, Kündigung |
| Sonstiges | 404 |

## Bildwelt

Alle Grafiken sind **eingebettete SVG** aus `src/svg.js` — keine externen Bilddateien, keine
Ladezeiten, in beiden Darstellungen scharf. Die Kuno-Figur ist dort als Vektor nachgebaut und folgt
dem Model Sheet: silberne Strähne, runde orangefarbene Brille, petrolfarbenes Overshirt,
orangefarbene Sneaker.

Wenn später echte Renderings vorliegen, ersetzen sie die SVG in den Video- und Hero-Flächen. Die
Struktur bleibt gleich.

## Stand und offene Punkte

**Die Rechtstexte sind Rohentwürfe.** Jede Seite trägt oben einen sichtbaren Hinweis darauf, und
alle einzusetzenden Angaben sind orange markiert. Sie dürfen so nicht online gehen — Impressum,
Datenschutz, AGB und Widerrufsbelehrung gehören vor dem Start in die anwaltliche Prüfung. Ein
Fehler in der Widerrufsbelehrung verlängert die Widerrufsfrist erheblich.

**Der Kontobereich ist eine Attrappe.** Es gibt keinen Server, keine Anmeldung und keine Zahlung.
Alle Formulare zeigen beim Absenden nur einen Hinweis. Die Anmeldung ist bewusst als
Magic-Link-Weg gestaltet, nicht mit Passwort.

**Inhalte stehen vor der Fachprüfung.** Die Texte auf der Themenseite stammen aus dem noch nicht
geprüften Skript von Pilot 01. Die Stand-Leiste zeigt deshalb überall „offen“.

## Nächste Schritte

1. Rechtstexte anwaltlich prüfen und die markierten Angaben einsetzen.
2. Fachprüfung von Pilot 01 einarbeiten, Stand-Datum und Prüfername setzen.
3. Newsletter- und Zahlungsanbindung entscheiden (Gumroad zuerst, eigener Shop später).
4. Zweite Themenseite anlegen — erst dann zeigt sich, ob die Vorlage trägt.
5. Echte Videodateien einbinden, die SVG-Flächen ersetzen.

# Kuno — Projektwissen

Diese Datei wird von jeder Claude-Code-Session automatisch gelesen. Sie ersetzt das Nacherzählen.
Wer hier etwas ändert, ändert es für alle Sessions.

---

## 1. Was das ist

Eine Medien-Familie der **MA Lionsgroup Service GmbH**: Erklärvideos und Druckmaterial für
Erwachsene, die etwas mit einer Behörde erledigen müssen. Erklärfigur und Dachmarke ist **Kuno**.

**Das Geschäftsmodell in einem Satz:** Kostenlose Kurzvideos bringen Reichweite, das verkaufte
Material bringt den Umsatz. Nicht umgekehrt.

| | |
|---|---|
| Standardweg | Einzelkauf eines Materialbündels, **4,90 €** |
| Zusatzangebot | Abo 4,99 €/Monat für Mehrfachbedarf, enthält alles Material |
| Kein | Werbung. Nirgends. |

Amortisation ist der Grund für diese Reihenfolge: Ein Printable kostet 400–900 € in der Erstellung
und ist nach ~200 Verkäufen bezahlt. Eine Video-Staffel kostet 12.000–18.000 € und braucht
Tausende Abo-Monate. **Deshalb geht das Material immer vor dem Video in den Verkauf.**

---

## 2. Stand

| Bereich | Stand |
|---|---|
| Konzept, Medien-Familie, Produktionsvorlage | fertig |
| Pilot 01 „Gewerbe anmelden“: Kurzvideo 60 s, Premiumvideo 5:56, 28 Bildaufträge | Skript fertig, **vor Fachprüfung** |
| Starterpaket, 6 Blätter A4 | druckfertiges PDF, **vor Fachprüfung** |
| Website, 26 Seiten, lokal lauffähig | fertig, Rechtstexte sind Entwürfe |
| Präsentation, 25 Folien | fertig |
| Prüfaufträge an Steuerberatung und Kanzlei | versandfertig, **noch nicht raus** |
| Probevideo, 5 s, Kuno Szene 1 | liegt im Higgsfield-Account, **noch niemand hat es gesehen** |

**Der eine Engpass:** Ohne Fachprüfung geht weder Material in den Verkauf noch Skript in die
Bildproduktion. Das ist eine harte Sperre, keine Vorsichtsmaßnahme — die Aufträge liegen fertig
unter `docs/fachpruefung/`, es fehlt nur die Kontaktadresse und der Versand.

---

## 3. Entscheidungen, die stehen

Diese sind gefallen. Nicht neu aufrollen, außer jemand will sie ausdrücklich kippen.

| Entscheidung | Warum |
|---|---|
| Figur heißt **Kuno**, nicht Klaro | Klaro ist mehrfach belegt, u. a. im Bildungsumfeld. Markenrecherche bei DPMA und EUIPO steht noch aus |
| **Es gibt genau eine Figur** | Jede weitere müsste über hunderte Shots identisch bleiben. Nebenrollen sind Objekte: oranger Rahmen statt Sachbearbeiterin, Umschlag statt Bote |
| Bildwelt: **hell und kulissenfrei** | Warmes Off-White, keine Architektur, höchstens drei Objekte im Bild. Die frühere Maschinenstadt „Der Apparat“ ist verworfen — zu düster |
| Reihennamen **schlicht und suchbar** | „Gründen und Selbstständigkeit“, nicht „Der Apparat“. Danach wird gesucht |
| **Einzelkauf vor Abo** | Das Ideenblatt positioniert sich gegen teure Abos, und es hat recht |
| **Material vor Video** | Siehe Amortisation oben |
| Kein dritter Projektname | Die Figur ist die Marke. „Anima“ war nur der Repository-Name und ist überall entfernt |

---

## 4. Regeln, die für jede Arbeit gelten

**Redaktion**
1. **Keine Zahl ohne Beleg.** Gebühren, Fristen, Grenzwerte und Paragrafen nur nach Fachprüfung.
   Bis dahin: „die Gebühr deiner Kommune“, nicht ein erfundener Betrag. Im Zweifel streichen,
   nicht abschwächen.
2. **Eine nächste Handlung.** Jedes Video, jede Seite endet mit genau einer konkreten Aufgabe.
3. **Regionale Unterschiede benennen.** Deutschland ist kommunal organisiert.
4. **Keine Einzelfallberatung.** Weder im Video noch im Support noch in Kommentaren.
5. **Der Free-Clip ist kein abgeschnittener Teaser.** Er muss allein nützlich sein.

**Produktion**
6. **Timing wird gerechnet:** Dauer = Wörter / 2,45 + 1,5 s. Nicht schneller sprechen, sondern
   Timeline neu rechnen.
7. **Alle Schilder, Formulare und Bildschirme werden leer gerendert.** Schrift entsteht in der
   Montage. KI-Schrift auf einem Behördenformular ist ein Glaubwürdigkeitsschaden.
8. **Nur Petrol und Orange sind Farbe.** Orange markiert das, worauf es ankommt — sonst nichts.

**Quelle der Wahrheit**
9. `docs/pilot-01-gewerbe-anmelden/produktionspaket.json` ist die einzige Quelle. Drehbuch,
   Prüfaufträge und Printable werden daraus **erzeugt**. Nie das Erzeugte von Hand ändern.

---

## 5. Befehle

```bash
# Drehbuch aus dem Produktionspaket
python3 tools/drehbuch.py

# Prüfaufträge (Steuerberatung + Kanzlei)
python3 tools/fachpruefung.py
python3 tools/md2pdf.py docs/fachpruefung/auftrag-steuerberatung.md docs/fachpruefung/auftrag-anwaltschaft.md

# Starterpaket als druckfertiges PDF
python3 tools/printable.py

# Website bauen und ansehen
cd website && node build.js && open index.html

# Präsentation
cd praesentation && node deck.js      # braucht pptxgenjs
```

Abhängigkeiten: `node`, `python3`, `pip install markdown python-pptx`, `npm i pptxgenjs playwright`.

---

## 6. Struktur

```
docs/medienfamilie.md              Dachkonzept: vier Bausteine, Erlösquellen, Zahlen
docs/konzept-erwachsenenformat.md  Baustein 4 im Detail: Bildwelt, Reihen, Recht
docs/vorlage/produktionsvorlage.md Die feste Vorlage für ALLE weiteren Themen
docs/start/videoplan.md            Die ersten zwölf Themen, Reihenfolge, Clip-Lücke
docs/start/portale-und-konten.md   Was anzumelden ist, in welcher Reihenfolge
docs/fachpruefung/                 Prüfaufträge, versandfertig
docs/pilot-01-gewerbe-anmelden/    Produktionspaket (JSON) + erzeugtes Drehbuch
material/starterpaket/             Das verkaufsfertige PDF
website/                           26 Seiten, src/ ist die Quelle, *.html wird erzeugt
praesentation/                     Deck + Generator
tools/                             Alle Generatoren
```

---

## 7. Was als Nächstes ansteht

In dieser Reihenfolge, weil sie voneinander abhängen:

1. **Prüfaufträge rausschicken.** Kontaktadresse in beide PDFs, dann an Steuerberatung und Kanzlei.
   Blockiert alles andere.
2. **Markenrecherche Kuno beauftragen** — DPMA und EUIPO, Nizza-Klassen 9, 16, 41. Vorher kein
   Logo, keine Domain, kein Shop.
3. **Domains und Handles sichern.** Kostet nichts, ist später nicht nachholbar.
4. **Probevideo ansehen** und entscheiden, ob Kuno getroffen ist.
5. Nach der Prüfung: Antworten ins JSON, Entwurfshinweise raus, Starterpaket in den Verkauf.

---

## 8. Für die lokale Session

Diese Datei entstand in einer Cloud-Session. Dort blockierte die Egress-Policy den Higgsfield-CDN
(`d8j0ntlcm91z4.cloudfront.net`, HTTP 403), weshalb generierte Bilder und Videos nie geprüft werden
konnten. **Lokal fällt das weg** — die Dateien lassen sich laden und ansehen.

Was lokal also nachzuholen ist:
- Das Probevideo gegen das Model Sheet prüfen.
- Weitere Szenen generieren und die Figurenkonsistenz beurteilen.
- Die echten Renderings in die Website einsetzen, wo jetzt noch Vektorgrafiken stehen
  (`website/src/svg.js`).

---

## 9. Arbeitsweise

- Rechtliche Vorbehalte stehen in den Dokumenten und in den Entwurfshinweisen der PDFs. Sie müssen
  nicht in jeder Antwort wiederholt werden.
- Was erzeugt wird, wird nicht von Hand nachgezogen. Generator ändern, neu bauen.
- Deutsch, auch in Commits.
- Branch: `claude/erklaervideo-portal-konzept-sdv8oz`.

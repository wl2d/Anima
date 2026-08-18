# Fachprüfung

Die Sperre vor der Produktion. Solange hier nichts freigegeben ist, geht kein Thema in die
Bildproduktion und kein Material in den Verkauf.

## Warum zwei Aufträge

Die offenen Punkte aus Pilot 01 gehören nicht alle zur selben Berufsgruppe. Wer eine
Steuerberatung nach Arbeitsverträgen fragt, bekommt keine belastbare Antwort und zahlt trotzdem.
Deshalb sind die Punkte aufgeteilt:

| Auftrag | Punkte | Inhalt |
|---|---|---|
| **Steuerberatung** | 26 | Gewerbebegriff, Abgrenzung zum freien Beruf, Zuständigkeit, Anmeldeformular, Folgepflichten, steuerliche Erfassung, OSS-Verfahren |
| **Rechtsanwaltskanzlei** | 5 | Nebentätigkeit und Arbeitsvertrag, Versicherungsstatus, die Schreiben, die nach der Anmeldung kommen |

Ein Punkt steht in beiden Aufträgen: die Auswirkung von haupt- oder nebenberuflicher Tätigkeit auf
den Krankenversicherungsstatus. Dazu sagen beide etwas, und beide Sichten brauchen wir.

## Die Dateien

| Datei | Zweck |
|---|---|
| `auftrag-steuerberatung.pdf` | Zum Versenden — das ist, was die Kanzlei bekommt |
| `auftrag-anwaltschaft.pdf` | dito |
| `auftrag-*.md` | Quelle. **Nicht von Hand ändern**, wird erzeugt |

## Neu erzeugen

Die Punkte stehen im Produktionspaket, nicht in diesen Dokumenten — so können sie nicht
auseinanderlaufen. Nach jeder Skriptänderung:

```bash
python3 tools/fachpruefung.py
python3 tools/md2pdf.py docs/fachpruefung/auftrag-steuerberatung.md docs/fachpruefung/auftrag-anwaltschaft.md
```

Die Zuordnung, welcher Punkt zu welchem Berufsträger geht, steht oben in `tools/fachpruefung.py`
in `ROUTING` und `BELEG_ROUTING`. Bei neuen Themen dort ergänzen.

## Vor dem Versenden ausfüllen

Beide Dokumente enthalten eine Stelle mit `{{ Kontaktadresse eintragen }}`. Die muss raus.

## Was mit den Antworten passiert

1. Antworten in `produktionspaket.json` einarbeiten: bestätigte Formulierungen bleiben, korrigierte
   werden ersetzt, gestrichene fliegen raus.
2. Das jeweilige Feld `fachpruefung_offen` der Szene leeren.
3. `quellen.zu_belegen` mit den Fundstellen füllen.
4. `fachpruefung.status` auf `erledigt` setzen, `geprueft_von`, `datum` und `naechste_pruefung`
   eintragen.
5. `python3 tools/drehbuch.py` — das Drehbuch zeigt dann null offene Punkte.

Erst danach ist Gate A offen.

## Zwei Fragen, die im Auftrag mitlaufen

Beide Dokumente fragen die Kanzlei zusätzlich:

- **Darf der Name auf der Seite stehen?** Das ist unser stärkstes Vertrauensmerkmal gegenüber
  kostenlosen Ratgebern. Wenn nein, nennen wir nur die Berufsgruppe.
- **Welcher Abstand für die Wiedervorlage?** Daraus wird das Datum `naechste_pruefung`.

Außerdem weisen beide Aufträge darauf hin, dass zwölf Themen geplant sind und ab Monat drei zwei
bis drei im Monat dazukommen. Für ein Angebot macht das einen Unterschied.

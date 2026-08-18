# Material

Die verkaufsfertigen Druckstücke. Erzeugt aus dem Produktionspaket, damit Video und Material nicht
auseinanderlaufen.

## Starterpaket „Gewerbe anmelden“

`starterpaket/kuno-starterpaket-gewerbe-anmelden.pdf` — 6 Blätter A4, 7 Seiten (Blatt 5 ist
beidseitig: Fragen vorn, Auflösung hinten).

| Blatt | Inhalt |
|---|---|
| 1 | Checkliste: bevor du hingehst |
| 2 | Die Tätigkeitsbeschreibung — zu vage, zu eng, brauchbar, mit Schreibfeld |
| 3 | Zum Mitnehmen — die Seite für den Termin |
| 4 | Was danach kommt — acht Punkte der ersten Monate |
| 5 | Selbstcheck, Auflösung auf der Rückseite |
| 6 | Angebot oder Rechnung? |

Blatt 6 ist das Weiterempfehlungsblatt: Es löst ein Problem, von dem die Käuferin vorher nichts
wusste.

## Neu erzeugen

```bash
python3 tools/printable.py
```

Inhalte ändern heißt: `docs/pilot-01-gewerbe-anmelden/produktionspaket.json` anpassen, dann neu
erzeugen. Die Blätter 1, 3 und 5 kommen direkt aus `checkliste` und `wissenstest` — dort ändern,
nicht im Skript.

## Vor dem Verkauf

**Jedes Blatt trägt einen Entwurfshinweis.** Der verschwindet erst, wenn die Fachprüfung durch ist:
in `tools/printable.py` die Funktion `blatt()` mit `warn=False` aufrufen und in der Fußzeile das
echte Stand-Datum eintragen. Vorher darf das PDF nicht in den Verkauf.

Gestaltet für Schwarz-Weiß-Druck: Die Farbe trägt keine Information, alle Kästchen und Linien
bleiben ohne Farbe lesbar.

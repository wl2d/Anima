# Anima

Erklärvideo-Portal: animierte Serien, die Erwachsenen die Systeme erklären, in denen sie leben —
Behörden, Steuern, Verträge, Gesundheit, Vorsorge. Erklärfigur ist **Klaro**, die Erzählwelt heißt
**Der Apparat**.

Kurzformate auf TikTok, Instagram und YouTube Shorts sind frei zugänglich. Die vollständigen,
fachlich geprüften Schritt-für-Schritt-Strecken samt Checklisten und Formularhilfen liegen im Portal
hinter einem Abo.

## Aufbau

| Pfad | Inhalt |
|---|---|
| [`docs/konzept-erwachsenenformat.md`](docs/konzept-erwachsenenformat.md) | Gesamtkonzept: Erzählwelt, Reihen, Free/Paywall-Trennung, Preise, Plattform, Rechtsrahmen, Roadmap |
| [`docs/vorlage/produktionsvorlage.md`](docs/vorlage/produktionsvorlage.md) | **Die feste Vorlage für alle Themen** — Figurenbibel, Set-Bibliothek, Szenengrammatik, Prompt-Baukasten, Redaktionsregeln, n8n-Pipeline |
| [`docs/pilot-01-gewerbe-anmelden/produktionspaket.json`](docs/pilot-01-gewerbe-anmelden/produktionspaket.json) | Pilot 01, vollständiges Produktionspaket für n8n |
| [`docs/pilot-01-gewerbe-anmelden/drehbuch.md`](docs/pilot-01-gewerbe-anmelden/drehbuch.md) | Lesbares Drehbuch, aus dem JSON erzeugt |
| [`tools/drehbuch.py`](tools/drehbuch.py) | Erzeugt das Drehbuch aus dem Produktionspaket |

Das JSON ist die einzige Quelle der Wahrheit. Änderungen gehören ins JSON, danach:

```bash
python3 tools/drehbuch.py docs/pilot-01-gewerbe-anmelden/produktionspaket.json
```

## Pilot 01 — Gewerbe anmelden

| | |
|---|---|
| Kurzvideo | 60 s, 9:16, 7 Szenen, frei zugänglich |
| Premiumvideo | 5:56, 16:9, 7 Kapitel, 21 Szenen |
| Dazu | Checkliste, Wissenstest, Portalseite, Social-Texte, 5 abgeleitete Clips |
| Status | **Entwurf vor Fachprüfung** — 20 offene Prüfpunkte, keine Quellen übergeben |

Das Skript nennt bewusst keine Paragrafen, Fristen, Gebühren oder Betragsgrenzen. Jede solche Aussage
steht als offener Prüfpunkt im JSON und muss vor der Produktion belegt oder gestrichen werden.

## Status

Konzept- und Skriptphase. Noch kein Anwendungscode.

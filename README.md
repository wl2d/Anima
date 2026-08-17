# Kuno

Medien-Familie rund um ein Versprechen: **Lernen und Alltag verständlich machen.** Vier Bausteine,
Printables als Umsatzbasis, Videos als Reichweiten- und Vertrauensmotor. Erklärfigur und Dachmarke
ist **Kuno**, die Bildwelt ist hell und kulissenfrei. Herausgeber: MA Lionsgroup Service GmbH.

Kurzformate auf TikTok, Instagram und YouTube Shorts sind frei zugänglich. Verkauft werden
Download-Materialien ab 4,90 €; das Abo für 4,99 € im Monat ist das Angebot für Mehrfachbedarf,
nicht der Standardweg.

> **Namensstand.** Der frühere Arbeitsname *Klaro* ist mehrfach belegt (u. a. KLARO GmbH, klaro media
> GmbH, KLARO Pausenspaß im Bildungsumfeld) und wurde durch **Kuno** ersetzt. Das beruht auf einem
> Web-Screen, **nicht** auf einer Markenrecherche — DPMA und EUIPO in den einschlägigen Nizza-Klassen
> plus anwaltliche Bewertung stehen aus und gehören erledigt, bevor Geld in Logo, Domains oder Shop
> fließt. Das Repository heißt aus historischen Gründen noch `Anima`; dahinter steht kein Konzept.

## Aufbau

| Pfad | Inhalt |
|---|---|
| [`docs/medienfamilie.md`](docs/medienfamilie.md) | **Dachkonzept** — die vier Bausteine, Auflösung des Konflikts Abo/Einzelkauf, ein Thema mit vier Erlösquellen, Marke, Zahlen, Roadmap |
| [`docs/konzept-erwachsenenformat.md`](docs/konzept-erwachsenenformat.md) | Baustein 4 im Detail: Erzählwelt, Reihen, Free/Paywall-Trennung, Plattform, Rechtsrahmen |
| [`docs/vorlage/produktionsvorlage.md`](docs/vorlage/produktionsvorlage.md) | **Die feste Vorlage für alle Themen** — Figurenbibel, Set-Bibliothek, Szenengrammatik, Printable-Aufbau, Prompt-Baukasten, n8n-Pipeline |
| [`docs/pilot-01-gewerbe-anmelden/produktionspaket.json`](docs/pilot-01-gewerbe-anmelden/produktionspaket.json) | Pilot 01, vollständiges Produktionspaket für n8n |
| [`docs/pilot-01-gewerbe-anmelden/drehbuch.md`](docs/pilot-01-gewerbe-anmelden/drehbuch.md) | Lesbares Drehbuch, aus dem JSON erzeugt |
| [`tools/drehbuch.py`](tools/drehbuch.py) | Erzeugt das Drehbuch aus dem Produktionspaket |

Das JSON ist die einzige Quelle der Wahrheit. Änderungen gehören ins JSON, danach:

```bash
python3 tools/drehbuch.py docs/pilot-01-gewerbe-anmelden/produktionspaket.json
```

## Pilot 01 — Gewerbe anmelden

| Ergebnis | Umfang | Erlösquelle |
|---|---|---|
| Gründer-Starterpaket | 6 Blätter, A4 | Direktverkauf 4,90 € |
| Premiumvideo | 5:56, 16:9, 7 Kapitel, 21 Szenen | Abo |
| Kurzvideo | 60 s, 9:16, 7 Szenen | Reichweite |
| Dazu | Portalseite, Social-Texte, 5 abgeleitete Clips | |

**Status: Entwurf vor Fachprüfung** — 20 offene Prüfpunkte, 10 belegpflichtige Aussagen, keine
Quellen übergeben. Das Skript nennt bewusst keine Paragrafen, Fristen, Gebühren oder Betragsgrenzen.
Jede solche Aussage steht als offener Punkt im JSON und blockiert die Produktion.

Das Printable geht in den Verkauf, **bevor der erste Frame gerendert ist** — dieselbe Fachprüfung
gibt beides frei, und es amortisiert in Hunderten von Verkäufen statt in Tausenden von Abo-Monaten.

## Status

Konzept- und Skriptphase. Noch kein Anwendungscode.

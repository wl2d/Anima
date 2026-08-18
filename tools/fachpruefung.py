#!/usr/bin/env python3
"""Erzeugt die Prüfaufträge aus dem Produktionspaket.

Die offenen Punkte stehen im JSON, nicht in einem separaten Dokument — so
können sie nicht auseinanderlaufen. Dieses Skript bündelt sie, ordnet sie
dem richtigen Berufsträger zu und schreibt zwei Auftragsdokumente.

    python3 tools/fachpruefung.py
"""
import json
import sys
from pathlib import Path

PAKET = Path("docs/pilot-01-gewerbe-anmelden/produktionspaket.json")
ZIEL = Path("docs/fachpruefung")

# Zuordnung je Szenen-ID und Prüfpunkt-Index.  "st" Steuerberatung,
# "ra" Anwaltschaft, "beides" wenn beide etwas dazu sagen müssen.
ROUTING = {
    "K-S02": ["st"], "K-S03": ["st"], "K-S04": ["st"], "K-S05": ["st", "st"],
    "K-S06": ["st"],
    "P-K0-S1": ["st"], "P-K1-S1": ["st"], "P-K1-S2": ["st"],
    "P-K2-S1": ["st"], "P-K2-S2": ["ra"],
    "P-K3-S1": ["st"], "P-K4-S3": ["st"],
    "P-K5-S1": ["st"], "P-K5-S2": ["st"], "P-K5-S3": ["st"],
    "P-K6-S1": ["st"], "P-K6-S2": ["st"], "P-K6-S3": ["ra"],
    "P-K7-S2": ["st"],
}
BELEG_ROUTING = {
    "Rechtsgrundlage und Begriff der Gewerbeanmeldung": "st",
    "Abgrenzung Gewerbe / freier Beruf": "st",
    "Örtliche Zuständigkeit am Betriebssitz": "st",
    "Anmeldepflicht auch bei nebenberuflicher Tätigkeit": "st",
    "Anzeige- und Genehmigungspflicht von Nebentätigkeiten gegenüber Arbeitgebern": "ra",
    "Auswirkung haupt-/nebenberuflich auf den Krankenversicherungsstatus": "beides",
    "Felder des bundeseinheitlichen Anmeldeformulars": "st",
    "Weiterleitung der Anmeldedaten an weitere Stellen": "st",
    "Öffentlichkeit von Teilen der Gewerbedaten und daraus folgende Angebotsschreiben": "ra",
    "Umsatzsteuerliche Behandlung digitaler Produkte an Verbraucher im EU-Ausland (OSS-Verfahren) vor dem ersten Verkauf": "st",
}

KOPF = """# Prüfauftrag {rolle}

**Thema: „Gewerbe anmelden“ — Erklärvideo, Kurzfassung und Materialbündel**

Auftraggeberin: MA Lionsgroup Service GmbH · Stand des Skripts: {stand} · {anzahl} Punkte

---

## Worum es geht

Wir produzieren Erklärvideos und Materialien für Erwachsene, die zum ersten Mal etwas mit einer
Behörde zu tun haben. Das erste Thema ist die Gewerbeanmeldung. Daraus entstehen ein kostenloses
Kurzvideo, ein Video von rund sechs Minuten und ein Bündel aus sechs Blättern zum Ausdrucken.

**Was wir von Ihnen brauchen:** eine Prüfung der unten stehenden Aussagen. Zu jedem Punkt genügt
eine von drei Antworten:

| Antwort | Bedeutung |
|---|---|
| **bestätigt** | Die Formulierung kann so bleiben. Bitte mit Fundstelle, wenn eine existiert. |
| **korrigiert** | Bitte die Formulierung angeben, die stattdessen zutrifft. |
| **streichen** | Nicht belegbar oder zu heikel. Wir nehmen die Aussage raus. |

**Was wir ausdrücklich nicht brauchen:** eine Beratung im Einzelfall, ein Gutachten oder eine
vollständige Darstellung des Rechtsgebiets. Unsere Inhalte sind allgemeine Information und dürfen
das auch nur sein.

## Unsere Grundregel

**Keine Zahl ohne Beleg.** Wo etwas nicht belegbar ist, streichen wir lieber, als es abzuschwächen.
Das Skript nennt deshalb bewusst keinen Paragrafen, keine Frist und keine Gebühr — es sagt
„die Gebühr deiner Kommune“ statt eines Betrages. Wenn Sie zu einem Punkt sagen „so pauschal nicht“,
ist das für uns ein brauchbares Ergebnis und kein Problem.

## Zwei organisatorische Fragen

1. **Namensnennung.** Auf jeder veröffentlichten Seite soll stehen, wer geprüft hat und wann —
   das ist unser wichtigstes Vertrauensmerkmal gegenüber kostenlosen Ratgebern. Sind Sie damit
   einverstanden, dort namentlich genannt zu werden? Wenn nein, nennen wir nur „geprüft durch eine
   Steuerberatung“ beziehungsweise „durch eine Rechtsanwaltskanzlei“.
2. **Wiedervorlage.** Wir setzen zu jedem Thema ein Datum für die nächste Prüfung. Welchen Abstand
   halten Sie hier für angemessen?

## Umfang

Dies ist das erste von zunächst zwölf geplanten Themen. Ab Monat drei rechnen wir mit zwei bis drei
Themen im Monat in vergleichbarem Umfang. Für ein Angebot auf dieser Grundlage — einzeln oder als
laufende Zusammenarbeit — sind wir dankbar.

## So antworten Sie am einfachsten

Pro Nummer eine Zeile, direkt in der E-Mail. Zum Beispiel:

```
P4  streichen — Gebührenhöhe ist kommunal, keine allgemeingültige Aussage möglich
P7  korrigiert — besser: „…“
B2  bestätigt — siehe [Fundstelle]
```

---

"""

FUSS = """
---

## Danach

Sobald Ihre Antworten vorliegen, arbeiten wir sie ein, setzen Stand-Datum und Prüfvermerk und geben
das Thema zur Produktion frei. Ohne diese Freigabe geht nichts in die Bildproduktion — das ist bei
uns eine feste Sperre im Ablauf, keine Absichtserklärung.

Rückfragen jederzeit an {kontakt}.
"""


def sammle(paket):
    szenen = [("Kurzvideo, Szene", s) for s in paket["kurzvideo"]["szenen"]]
    for k in paket["premiumvideo"]["kapitel"]:
        for s in k["szenen"]:
            szenen.append((f"Premiumvideo, Kapitel {k['nr']} „{k['titel']}“", s))

    punkte = {"st": [], "ra": []}
    nr = 0
    for teil, s in szenen:
        for i, frage in enumerate(s["fachpruefung_offen"]):
            nr += 1
            ziele = ROUTING.get(s["id"], ["st"])
            ziel = ziele[i] if i < len(ziele) else ziele[-1]
            eintrag = {
                "nr": f"P{nr}", "id": s["id"], "ort": teil,
                "frage": frage, "text": s["sprechertext"],
            }
            for z in (["st", "ra"] if ziel == "beides" else [ziel]):
                punkte[z].append(eintrag)

    belege = {"st": [], "ra": []}
    for i, q in enumerate(paket["quellen"]["zu_belegen"], 1):
        ziel = BELEG_ROUTING.get(q["aussage"], "st")
        eintrag = {"nr": f"B{i}", "aussage": q["aussage"]}
        for z in (["st", "ra"] if ziel == "beides" else [ziel]):
            belege[z].append(eintrag)
    return punkte, belege


def schreibe(rolle, datei, punkte, belege, stand, kontakt):
    aus = [KOPF.format(rolle=rolle, stand=stand,
                       anzahl=len(punkte) + len(belege), kontakt=kontakt)]

    aus.append("## Teil 1 · Aussagen im Skript\n")
    aus.append("Jeweils der Satz, wie er gesprochen wird, und die Frage dazu.\n")
    for p in punkte:
        aus.append(f"### {p['nr']} · {p['ort']} `{p['id']}`\n")
        aus.append(f"> {p['text']}\n")
        aus.append(f"**Frage:** {p['frage']}\n")
        aus.append("**Antwort:** ☐ bestätigt ☐ korrigiert ☐ streichen\n")

    aus.append("---\n\n## Teil 2 · Aussagen, für die uns eine Fundstelle fehlt\n")
    aus.append("Hier geht es nicht um eine Formulierung, sondern um die Grundlage dahinter. "
               "Eine Fundstelle genügt — wir formulieren daraus selbst.\n")
    aus.append("| Nr. | Aussage | Fundstelle |\n|---|---|---|")
    for b in belege:
        aus.append(f"| **{b['nr']}** | {b['aussage']} | |")
    aus.append("")
    aus.append(FUSS.format(kontakt=kontakt))
    Path(datei).write_text("\n".join(aus), encoding="utf-8")
    return len(punkte) + len(belege)


def main():
    paket = json.loads(PAKET.read_text(encoding="utf-8"))
    stand = paket["meta"]["stand"] or "Entwurf, ungeprüft"
    kontakt = "{{ Kontaktadresse eintragen }}"
    ZIEL.mkdir(parents=True, exist_ok=True)
    punkte, belege = sammle(paket)

    a = schreibe("Steuerberatung", ZIEL / "auftrag-steuerberatung.md",
                 punkte["st"], belege["st"], stand, kontakt)
    b = schreibe("Rechtsanwaltskanzlei", ZIEL / "auftrag-anwaltschaft.md",
                 punkte["ra"], belege["ra"], stand, kontakt)
    print(f"Steuerberatung: {a} Punkte  ·  Anwaltschaft: {b} Punkte")
    print(f"geschrieben nach {ZIEL}/")


if __name__ == "__main__":
    main()

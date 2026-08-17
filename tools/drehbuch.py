#!/usr/bin/env python3
"""Erzeugt das lesbare Drehbuch aus dem Produktionspaket.

Das JSON ist die einzige Quelle der Wahrheit. Das Drehbuch wird immer daraus
erzeugt, damit beide Fassungen nicht auseinanderlaufen.

    python3 tools/drehbuch.py docs/pilot-01-gewerbe-anmelden/produktionspaket.json
"""
import json
import sys
from pathlib import Path


def mmss(sek):
    return f"{int(sek) // 60}:{int(sek) % 60:02d}"


def szene(s, out):
    dauer = s["bis_sek"] - s["von_sek"]
    woerter = len(s["sprechertext"].split())
    kopf = f"### {s['id']} · {mmss(s['von_sek'])}–{mmss(s['bis_sek'])}"
    if s.get("funktion"):
        kopf += f" · {s['funktion']}"
    out.append(kopf)
    out.append("")
    out.append(f"> {s['sprechertext']}")
    out.append("")
    out.append(f"| | |\n|---|---|")
    out.append(f"| Bild | {s['bild']} |")
    out.append(f"| Kamera | {s['kamera']} |")
    out.append(f"| Emotion | {s['emotion']} |")
    te = s["texteinblendung"]
    out.append(f"| Einblendung | „{te['text']}\" · {te['position']} · ab {te['zeitpunkt_sek']} s |")
    out.append(f"| Takt | {dauer} s · {woerter} Wörter · {woerter / dauer:.2f} W/s |")
    out.append("")
    if s["fachpruefung_offen"]:
        out.append("**Fachprüfung offen:**")
        for f in s["fachpruefung_offen"]:
            out.append(f"- {f}")
        out.append("")
    out.append("<details><summary>Higgsfield-Prompt</summary>")
    out.append("")
    out.append("```")
    out.append(s["higgsfield_prompt"])
    out.append("```")
    out.append("")
    out.append("</details>")
    out.append("")


def main(pfad):
    d = json.loads(Path(pfad).read_text(encoding="utf-8"))
    m, out = d["meta"], []

    out += [
        f"# {m['titel']}",
        "",
        f"**Drehbuch · {m['reihe']}, Staffel {m['staffel']}, Episode {m['episode']} · "
        f"Erklärfigur {m['erklaerfigur']}**",
        "",
        "> Erzeugt aus `produktionspaket.json`. Nicht von Hand ändern — "
        "Änderungen gehören ins JSON, dann `python3 tools/drehbuch.py` erneut ausführen.",
        "",
        f"Status: **{m['status']}** · Fachprüfung: **{d['fachpruefung']['status']}** · "
        f"Stand: {m['stand'] or 'offen'}",
        "",
        "## Lernziel",
        "",
        d["lernziel"]["hauptziel"],
        "",
        "**Eine nächste Handlung:** " + d["lernziel"]["eine_naechste_handlung"],
        "",
        "---",
        "",
        f"# Kurzvideo · {d['kurzvideo']['laenge_sek']} s · {d['kurzvideo']['format']}",
        "",
        d["kurzvideo"]["regel"],
        "",
    ]
    for s in d["kurzvideo"]["szenen"]:
        szene(s, out)

    L = d["premiumvideo"]["laenge_sek"]
    out += ["---", "", f"# Premiumvideo · {mmss(L)} · {d['premiumvideo']['format']}", ""]
    for kap in d["premiumvideo"]["kapitel"]:
        out += [
            f"## Kapitel {kap['nr']} · {kap['titel']} "
            f"({mmss(kap['von_sek'])}–{mmss(kap['bis_sek'])})",
            "",
        ]
        for s in kap["szenen"]:
            szene(s, out)

    offen = [
        f"- `{s['id']}` — {f}"
        for s in d["kurzvideo"]["szenen"]
        + [x for k in d["premiumvideo"]["kapitel"] for x in k["szenen"]]
        for f in s["fachpruefung_offen"]
    ]
    out += ["---", "", "# Fachprüfung: offene Punkte", ""]
    out += offen or ["Keine offenen Punkte."]
    out += ["", "## Zu belegende Aussagen", ""]
    out += [f"- {q['aussage']}" for q in d["quellen"]["zu_belegen"]]
    out += ["", d["quellen"]["hinweis"], ""]

    ziel = Path(pfad).with_name("drehbuch.md")
    ziel.write_text("\n".join(out), encoding="utf-8")
    print(f"{ziel} geschrieben — {len(offen)} offene Prüfpunkte")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else
         "docs/pilot-01-gewerbe-anmelden/produktionspaket.json")

#!/usr/bin/env python3
"""Erzeugt das Starterpaket als druckfertiges PDF aus dem Produktionspaket.

Sechs Blaetter A4. Inhalte kommen aus produktionspaket.json, damit Video und
Material nicht auseinanderlaufen.

    python3 tools/printable.py
"""
import json
import subprocess
from pathlib import Path

PAKET = Path("docs/pilot-01-gewerbe-anmelden/produktionspaket.json")
ZIEL = Path("material/starterpaket/kuno-starterpaket-gewerbe-anmelden.pdf")

STIL = """
@page{size:A4;margin:0}
*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;color:#1B211F;
  font-size:10.5pt;line-height:1.5}
.blatt{width:210mm;height:297mm;padding:18mm 18mm 14mm;position:relative;
  page-break-after:always;background:#fff;display:flex;flex-direction:column}
.blatt:last-child{page-break-after:auto}
.kopf{display:flex;align-items:flex-start;gap:10mm;justify-content:space-between;
  padding-bottom:5mm;border-bottom:1.6pt solid #1B211F;margin-bottom:7mm}
.marke{display:flex;align-items:center;gap:2.4mm;font-family:Georgia,serif;
  font-size:13pt;font-weight:700;white-space:nowrap}
.pkt{width:2.8mm;height:2.8mm;border-radius:50%;background:#C25508;display:inline-block}
.blattnr{font-size:8pt;letter-spacing:.14em;text-transform:uppercase;color:#8B9089;text-align:right}
h1{font-family:Georgia,serif;font-size:21pt;line-height:1.1;margin:0 0 2mm;letter-spacing:-.01em}
.unter{color:#69716B;font-size:10pt;margin:0 0 6mm;max-width:150mm}
h2{font-family:Georgia,serif;font-size:12.5pt;margin:6mm 0 3mm;color:#2E5A54;break-after:avoid}
h2:first-of-type{margin-top:0}
.zeile{display:flex;gap:3.4mm;align-items:flex-start;padding:1.9mm 0;
  border-bottom:.4pt solid #EDE8DC;break-inside:avoid}
.box{width:4.2mm;height:4.2mm;border:1pt solid #69716B;border-radius:.8mm;flex:none;margin-top:.7mm}
.zeile span{font-size:9.8pt;line-height:1.45}
.inhalt{flex:1}
.fuss{margin-top:auto;padding-top:4mm;border-top:.6pt solid #DED8CC;
  display:flex;justify-content:space-between;gap:6mm;font-size:7.4pt;color:#8B9089;line-height:1.4}
.warn{background:#FBEFE3;border-radius:1.6mm;padding:3.4mm 4.4mm;font-size:8.6pt;
  color:#8A3D06;margin-bottom:5mm;line-height:1.45}
.warn b{color:#C25508}
.karte{background:#F3F0E9;border-radius:2mm;padding:5mm;margin-bottom:4mm;break-inside:avoid}
.karte.gut{background:#E6EFEC}
.marke-klein{font-size:8pt;letter-spacing:.13em;text-transform:uppercase;font-weight:700;margin-bottom:2mm}
.schlecht .marke-klein{color:#8B9089}
.gut .marke-klein{color:#2E5A54}
.bsp{font-family:Georgia,serif;font-size:11.5pt;font-style:italic}
.feld{border:.8pt solid #C9C4B8;border-radius:1.6mm;height:20mm;margin-top:2mm;
  background:repeating-linear-gradient(#fff 0 8mm,#EDE8DC 8mm 8.3pt)}
.raster{display:grid;grid-template-columns:1fr 1fr;gap:4mm}
.mon{border:.6pt solid #E0D9CC;border-radius:1.6mm;padding:3.4mm 4mm;break-inside:avoid}
.mon .wann{font-size:7.6pt;letter-spacing:.12em;text-transform:uppercase;color:#C25508;
  font-weight:700;margin-bottom:1.4mm}
.mon .was{font-family:Georgia,serif;font-size:10.5pt;margin-bottom:1mm}
.mon .det{font-size:8.6pt;color:#69716B;line-height:1.4}
.frage{margin-bottom:4.6mm;break-inside:avoid}
.frage .f{font-family:Georgia,serif;font-size:11pt;margin-bottom:2mm}
.antw{display:flex;gap:3mm;align-items:flex-start;padding:1.2mm 0;font-size:9.6pt}
.kreis{width:4mm;height:4mm;border:1pt solid #69716B;border-radius:50%;flex:none;margin-top:.8mm}
.loesung{background:#F3F0E9;border-radius:2mm;padding:4mm 5mm;font-size:9pt;line-height:1.5}
.loesung b{color:#2E5A54}
.loesung div{padding:1.6mm 0;border-bottom:.4pt solid #E4DFD3}
.loesung div:last-child{border-bottom:0}
.merk{display:flex;gap:3.4mm;padding:2.6mm 0;border-bottom:.4pt solid #EDE8DC;break-inside:avoid}
.ampel{width:5mm;height:5mm;border-radius:50%;flex:none;margin-top:.6mm}
.rot{background:#C25508}.gruen{background:#2E5A54}
.merk b{display:block;font-size:9.8pt;margin-bottom:.6mm}
.merk span{font-size:9pt;color:#69716B;line-height:1.42}
"""


def blatt(nr, titel, unter, inhalt, warn=True):
    """nr darf auch Text sein, etwa "5 &middot; R&uuml;ckseite"."""
    hinweis = ('<div class="warn"><b>Entwurf vor der Fachpr&uuml;fung.</b> Dieses Blatt ist noch '
               'nicht fachlich gepr&uuml;ft und darf so nicht verkauft werden. Verfahren, '
               'Unterlagen und Geb&uuml;hren unterscheiden sich je nach Gemeinde.</div>') if warn else ""
    return f"""<div class="blatt">
  <div class="kopf">
    <div class="marke"><span class="pkt"></span>Kuno</div>
    <div class="blattnr">Blatt {nr}<br>Gewerbe anmelden</div>
  </div>
  <h1>{titel}</h1>
  <p class="unter">{unter}</p>
  {hinweis}
  <div class="inhalt">{inhalt}</div>
  <div class="fuss">
    <span>Kuno &middot; MA Lionsgroup Service GmbH &middot; Stand: offen, vor Fachpr&uuml;fung</span>
    <span>Orientierung, keine Rechts- oder Steuerberatung im Einzelfall.</span>
  </div>
</div>"""


def zeilen(punkte):
    return "".join(f'<div class="zeile"><span class="box"></span><span>{p}</span></div>'
                   for p in punkte)


def baue(paket):
    ck = paket["checkliste"]
    wt = paket["wissenstest"]

    # Blatt 1 — Checkliste, erste zwei Abschnitte
    b1 = "".join(f"<h2>{a['titel']}</h2>{zeilen(a['punkte'])}" for a in ck["abschnitte"][:2])
    # Blatt 3 — Mitnahmeblatt aus dem Unterlagen-Abschnitt
    b3 = ("<h2>Das nimmst du mit</h2>" + zeilen(ck["abschnitte"][1]["punkte"]) +
          "<h2>Meine T&auml;tigkeitsbeschreibung</h2>"
          "<p style='font-size:9.4pt;color:#69716B;margin:0'>Vor dem Termin hier eintragen, "
          "damit du sie nicht am Schalter erfinden musst.</p><div class='feld'></div>"
          "<h2>Fragen, die ich am Amt stellen will</h2><div class='feld'></div>")
    # Blatt 4 — Kalender aus dem Abschnitt "Direkt danach"
    monate = [
        ("In den ersten Tagen", "Anmeldebest&auml;tigung sichern",
         "Einscannen und digital ablegen. Du brauchst sie bei Bank, Lieferanten und Kammern."),
        ("In den ersten Wochen", "Steuerliche Erfassung",
         "Der Fragebogen kommt &uuml;ber ELSTER. Die gesch&auml;tzte Umsatzangabe bestimmt sp&auml;tere Vorauszahlungen."),
        ("In den ersten Wochen", "Krankenkasse informieren",
         "Ob haupt- oder nebenberuflich gilt, kann den Versicherungsstatus ver&auml;ndern."),
        ("In den ersten Wochen", "Post genau lesen",
         "Schreiben, die aussehen wie Rechnungen einer Beh&ouml;rde, sind h&auml;ufig Angebote. Siehe Blatt 6."),
        ("Erste Monate", "Gesch&auml;ftskonto und Buchhaltung",
         "Privates und Gesch&auml;ftliches trennen, Belege ab dem ersten Tag ordnen."),
        ("Erste Monate", "Kammer und Berufsgenossenschaft",
         "Pr&uuml;fen, ob eine Zust&auml;ndigkeit besteht, und Beitr&auml;ge einplanen."),
        ("Laufend", "R&uuml;cklage f&uuml;r Steuern",
         "Einen festen Anteil jedes Eingangs beiseitelegen. Das zweite Jahr ist teurer als das erste."),
        ("Vor der ersten Rechnung", "Pflichtangaben pr&uuml;fen",
         "Eine Rechnung ohne die richtigen Angaben macht Arbeit &mdash; auf beiden Seiten."),
    ]
    b4 = ('<div class="raster">' + "".join(
        f'<div class="mon"><div class="wann">{w}</div><div class="was">{t}</div>'
        f'<div class="det">{d}</div></div>' for w, t, d in monate) + "</div>")

    # Blatt 5 — Selbstcheck
    fragen = "".join(
        f'<div class="frage"><div class="f">{f["nr"]}. {f["frage"]}</div>' +
        "".join(f'<div class="antw"><span class="kreis"></span><span>{a}</span></div>'
                for a in f["antworten"]) + "</div>"
        for f in wt["fragen"])
    loesung = ('<div class="loesung">' + "".join(
        f'<div><b>{f["nr"]}. Antwort {chr(97 + f["richtig"])}</b> &mdash; {f["erklaerung"]}</div>'
        for f in wt["fragen"]) + "</div>")

    # Blatt 6 — Angebot oder Rechnung
    merkmale = [
        ("rot", "Es steht klein &bdquo;Angebot&ldquo; oder &bdquo;Eintragungsofferte&ldquo; darin",
         "Meist im Flie&szlig;text oder in winziger Schrift am Rand. Wer das findet, hat die Frage beantwortet."),
        ("rot", "Die Leistung ist ein Eintrag in ein Register, das du nicht kennst",
         "Amtliche Register kosten in der Regel keine gesonderte Zahlungsaufforderung per Post."),
        ("rot", "Der Absender klingt amtlich, ist aber eine Firma",
         "Namen mit &bdquo;Zentrale&ldquo;, &bdquo;Amt&ldquo; oder &bdquo;Register&ldquo; sind kein Nachweis. Impressum pr&uuml;fen."),
        ("rot", "Kurze Zahlungsfrist und Druck",
         "Beh&ouml;rden setzen Fristen, aber sie arbeiten selten mit Dringlichkeit als Verkaufsmittel."),
        ("gruen", "Echte Beh&ouml;rdenpost nennt ein Aktenzeichen und eine Rechtsgrundlage",
         "Und sie bezieht sich auf einen Vorgang, den du kennst."),
        ("gruen", "Im Zweifel: nicht zahlen, sondern beim Gewerbeamt anrufen",
         "Eine Nachfrage kostet f&uuml;nf Minuten. Eine unn&ouml;tige Zahlung kostet mehr."),
    ]
    b6 = ("<h2>Woran du es erkennst</h2>" + "".join(
        f'<div class="merk"><span class="ampel {k}"></span><div><b>{t}</b><span>{d}</span></div></div>'
        for k, t, d in merkmale) +
        '<div class="karte" style="margin-top:6mm"><div class="marke-klein">Warum das &uuml;berhaupt passiert</div>'
        '<div style="font-size:9.6pt;line-height:1.5">Teile der Gewerbedaten sind &ouml;ffentlich. '
        'Deshalb wissen private Anbieter innerhalb weniger Tage, dass du angemeldet hast &mdash; '
        'und schreiben dich an.</div></div>')

    b2 = ('<div class="karte schlecht"><div class="marke-klein">Zu vage &mdash; kommt oft zur&uuml;ck</div>'
          '<div class="bsp">&bdquo;Dienstleistungen aller Art&ldquo;</div></div>'
          '<div class="karte schlecht"><div class="marke-klein">Zu eng &mdash; zwingt sp&auml;ter zur &Auml;nderung</div>'
          '<div class="bsp">&bdquo;Erstellung von Webseiten&ldquo;</div></div>'
          '<div class="karte gut"><div class="marke-klein">Brauchbar &mdash; erkennbar und mit Luft</div>'
          '<div class="bsp">&bdquo;Erstellung und Pflege von Webseiten sowie Grafik- und '
          'Fotografiedienstleistungen&ldquo;</div></div>'
          '<h2>Deine Fassung</h2>'
          '<p style="font-size:9.4pt;color:#69716B;margin:0">Erst hinschreiben, dann streichen, '
          'was zu eng ist. Zwei bis drei T&auml;tigkeiten sind meist genug.</p>'
          '<div class="feld" style="height:26mm"></div>'
          '<h2>Pr&uuml;ffragen</h2>' + zeilen([
              "Erkennt jemand daran, was ich tue?",
              "H&auml;tte ich in einem halben Jahr noch Luft f&uuml;r eine kleine Erweiterung?",
              "Habe ich T&auml;tigkeiten drin, die eine Erlaubnis brauchen k&ouml;nnten?",
          ]))

    blaetter = [
        ("1 von 6", "Checkliste: bevor du hingehst",
         "Zwei Abschnitte zum Abhaken. Was hier steht, entscheidet, ob der Termin in einem oder in zwei Anl&auml;ufen erledigt ist.", b1),
        ("2 von 6", "Die T&auml;tigkeitsbeschreibung",
         "Das Feld, an dem es am h&auml;ufigsten hakt. Zu vage kommt zur&uuml;ck, zu eng zwingt dich sp&auml;ter zur &Auml;nderung.", b2),
        ("3 von 6", "Zum Mitnehmen",
         "Diese Seite ausdrucken und zum Termin mitnehmen. Mehr brauchst du dort nicht in der Hand.", b3),
        ("4 von 6", "Was danach kommt",
         "Die Anmeldung ist ein Startsignal, kein Endpunkt. Diese Punkte laufen in den ersten Monaten auf dich zu.", b4),
        ("5 von 6", "Selbstcheck",
         "F&uuml;nf Fragen. Wer vier davon richtig hat, ist gut vorbereitet. "
         "Die Aufl&ouml;sung steht auf der R&uuml;ckseite &mdash; erst raten, dann umdrehen.",
         fragen),
        ("5 &middot; R&uuml;ckseite", "Aufl&ouml;sung",
         "Vier von f&uuml;nf richtig? Dann kannst du den Termin machen. Bei weniger lohnt ein "
         "Blick ins Video.", loesung),
        ("6 von 6", "Angebot oder Rechnung?",
         "Das Blatt, von dem du noch nicht wusstest, dass du es brauchst. Kurz nach der Anmeldung kommt Post, die aussieht wie eine Rechnung.", b6),
    ]
    return "".join(blatt(*b) for b in blaetter)


def main():
    paket = json.loads(PAKET.read_text(encoding="utf-8"))
    html = (f'<!doctype html><html lang="de"><head><meta charset="utf-8">'
            f"<title>Kuno Starterpaket</title><style>{STIL}</style></head>"
            f"<body>{baue(paket)}</body></html>")
    ZIEL.parent.mkdir(parents=True, exist_ok=True)
    tmp = ZIEL.with_suffix(".tmp.html")
    tmp.write_text(html, encoding="utf-8")

    js = """
    const {chromium}=require('playwright');
    (async()=>{const b=await chromium.launch({executablePath:process.argv[2]});
      const p=await b.newPage();
      await p.goto('file://'+process.argv[1]);
      await p.pdf({path:process.argv[3],width:'210mm',height:'297mm',printBackground:true,
        margin:{top:'0',bottom:'0',left:'0',right:'0'}});
      await b.close();})();
    """
    wurzel = Path(__file__).resolve().parent.parent
    subprocess.run(["node", "-e", js, str(tmp.resolve()),
                    "/opt/pw-browsers/chromium-1194/chrome-linux/chrome", str(ZIEL.resolve())],
                   check=True, cwd=str(wurzel / "website"))
    tmp.unlink()
    print(f"{ZIEL}  ({ZIEL.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()

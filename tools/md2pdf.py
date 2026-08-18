#!/usr/bin/env python3
"""Wandelt Markdown in ein druckfertiges PDF — für alles, was das Haus verlässt.

    python3 tools/md2pdf.py docs/fachpruefung/auftrag-steuerberatung.md
"""
import subprocess
import sys
from pathlib import Path

import markdown

STIL = """
@page { size: A4; margin: 20mm 18mm 18mm; }
*{box-sizing:border-box}
body{font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;font-size:10.5pt;line-height:1.55;
  color:#1B211F;margin:0}
h1{font-family:Georgia,serif;font-size:22pt;line-height:1.15;margin:0 0 6pt;letter-spacing:-.01em}
h2{font-family:Georgia,serif;font-size:14pt;margin:22pt 0 7pt;padding-top:7pt;
  border-top:1px solid #E0D9CC;break-after:avoid}
h3{font-size:10.5pt;margin:16pt 0 5pt;color:#2E5A54;break-after:avoid}
h3 code{background:none;color:#8B9089;font-size:9pt;font-weight:400}
p{margin:0 0 8pt}
strong{color:#1B211F}
blockquote{margin:7pt 0;padding:8pt 12pt;background:#F3F0E9;border-left:2.5pt solid #C25508;
  font-style:italic;break-inside:avoid}
blockquote p{margin:0}
table{width:100%;border-collapse:collapse;font-size:9.5pt;margin:9pt 0}
th,td{border:1px solid #DED8CC;padding:5pt 7pt;text-align:left;vertical-align:top}
th{background:#EFEAE0;font-size:8.5pt;text-transform:uppercase;letter-spacing:.06em}
td:last-child:empty{min-width:60pt}
code{background:#EFEAE0;padding:1pt 4pt;border-radius:3px;font-size:9pt}
pre{background:#F3F0E9;padding:9pt 12pt;border-radius:5px;font-size:9pt;overflow-x:auto}
pre code{background:none;padding:0}
ul,ol{margin:0 0 8pt;padding-left:16pt}
li{margin-bottom:4pt}
hr{border:0;border-top:1px solid #E0D9CC;margin:16pt 0}
.punkt{break-inside:avoid;page-break-inside:avoid}
"""


def bloecke_zusammenhalten(html):
    """Fasst jede h3-Ueberschrift mit ihrem Inhalt zusammen, damit ein
    Pruefpunkt nicht ueber den Seitenumbruch zerrissen wird."""
    import re
    teile = re.split(r"(?=<h3>)", html)
    aus = []
    for teil in teile:
        if teil.startswith("<h3>"):
            rest = ""
            schnitt = teil.find("<hr")
            if schnitt != -1:
                teil, rest = teil[:schnitt], teil[schnitt:]
            aus.append(f'<div class="punkt">{teil}</div>{rest}')
        else:
            aus.append(teil)
    return "".join(aus)


def main(pfad):
    quelle = Path(pfad)
    html_text = markdown.markdown(quelle.read_text(encoding="utf-8"),
                                  extensions=["tables", "fenced_code"])
    html_text = bloecke_zusammenhalten(html_text)
    titel = quelle.stem.replace("-", " ")
    html = (f'<!doctype html><html lang="de"><head><meta charset="utf-8">'
            f"<title>{titel}</title><style>{STIL}</style></head><body>{html_text}</body></html>")
    tmp = quelle.with_suffix(".tmp.html")
    tmp.write_text(html, encoding="utf-8")

    js = """
    const {chromium}=require('playwright');
    (async()=>{const b=await chromium.launch({executablePath:process.argv[2]});
      const p=await b.newPage();
      await p.goto('file://'+process.argv[1]);
      await p.pdf({path:process.argv[3],format:'A4',printBackground:true,
        margin:{top:'20mm',bottom:'18mm',left:'18mm',right:'18mm'},
        displayHeaderFooter:true,headerTemplate:'<div></div>',
        footerTemplate:'<div style="width:100%;font-size:7pt;color:#8B9089;padding:0 18mm;'
          +'font-family:Helvetica,Arial,sans-serif;text-align:right">'
          +'<span class="pageNumber"></span> / <span class="totalPages"></span></div>'});
      await b.close();})();
    """
    ziel = quelle.with_suffix(".pdf").resolve()
    chrome = "/opt/pw-browsers/chromium-1194/chrome-linux/chrome"
    # playwright liegt im Website-Projekt, deshalb von dort aus starten
    wurzel = Path(__file__).resolve().parent.parent
    subprocess.run(["node", "-e", js, str(tmp.resolve()), chrome, str(ziel)],
                   check=True, cwd=str(wurzel / "website"))
    tmp.unlink()
    print(f"{ziel}  ({ziel.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    for p in sys.argv[1:] or ["docs/fachpruefung/auftrag-steuerberatung.md"]:
        main(p)

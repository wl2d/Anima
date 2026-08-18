#!/usr/bin/env node
/* Erzeugt Screenshots aller Seiten zur Sichtpruefung.
   Die Bilder selbst gehoeren nicht ins Repo — sie sind jederzeit neu erzeugbar.

       node build.js && node screenshots.js
       node screenshots.js index thema-gewerbe-anmelden     # nur einzelne Seiten
*/
const fs = require("fs");
const path = require("path");

const BREITEN = [["desktop", 1400], ["mobil", 390]];
const NUR = process.argv.slice(2);

(async () => {
  let chromium;
  try { ({ chromium } = require("playwright")); }
  catch { console.error("playwright fehlt:  npm install playwright"); process.exit(1); }

  // Der mitgelieferte Chromium liegt je nach Umgebung woanders
  const kandidaten = [
    process.env.CHROME_PATH,
    "/opt/pw-browsers/chromium-1194/chrome-linux/chrome",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].filter(Boolean);
  const exe = kandidaten.find(p => { try { return fs.existsSync(p); } catch { return false; } });

  const seiten = fs.readdirSync(__dirname)
    .filter(f => f.endsWith(".html"))
    .map(f => f.replace(/\.html$/, ""))
    .filter(f => NUR.length === 0 || NUR.includes(f));

  const browser = await chromium.launch(exe ? { executablePath: exe } : {});
  const ausgabe = path.join(__dirname, "screenshots");
  fs.mkdirSync(ausgabe, { recursive: true });

  let probleme = 0;
  for (const name of seiten) {
    for (const [label, breite] of BREITEN) {
      const seite = await browser.newPage({ viewport: { width: breite, height: 1000 } });
      const fehler = [];
      seite.on("pageerror", e => fehler.push(e.message));
      await seite.goto("file://" + path.join(__dirname, name + ".html"));
      await seite.waitForTimeout(250);
      await seite.screenshot({ path: path.join(ausgabe, `${name}-${label}.png`), fullPage: true });
      const ueber = await seite.evaluate(() =>
        document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (ueber > 2 || fehler.length) {
        probleme++;
        console.log(`  ${name} (${label}): ` +
          (ueber > 2 ? `scrollt ${ueber}px zur Seite ` : "") + fehler.join("; "));
      }
      await seite.close();
    }
  }
  await browser.close();
  console.log(`${seiten.length} Seiten in zwei Breiten → screenshots/`);
  console.log(probleme ? `${probleme} Auffälligkeiten, siehe oben` : "keine Auffälligkeiten");
})();

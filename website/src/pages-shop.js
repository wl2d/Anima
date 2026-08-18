const S = require("./svg.js");
const D = require("./daten.js");

const material = `
<div class="wrap">
  <nav class="krume" aria-label="Pfad"><a href="index.html">Start</a> › <span>Material</span></nav>
  <section class="eng" style="padding-top:14px">
    <div class="split oben">
      <div>
        <h1>Material zum Ausdrucken</h1>
        <p class="lead">Checklisten, Vorlagen und Ausfüllhilfen. Einmal kaufen, dauerhaft behalten —
          kein Abo, keine Verlängerung, kein Ablaufdatum.</p>
      </div>
      <div class="ill">${S.blaetter()}</div>
    </div>
    <div class="gitter g2" style="margin-top:38px">
      ${D.MATERIAL.map(([href, name, text, preis, status]) => {
        const inhalt = `<span class="chip ${status === "verfügbar" ? "" : "grau"}">${status}</span>
          <h3 style="margin-top:14px">${name}</h3>
          <p class="klein">${text}</p>
          <div class="preis" style="font-size:26px">${preis}<small> inkl. USt.</small></div>`;
        return href ? `<a class="karte hell" href="${href}">${inhalt}</a>`
                    : `<div class="karte rand">${inhalt}</div>`;
      }).join("")}
    </div>
    <div class="merk" style="margin-top:34px">
      <strong>Für Beratungsstellen und Gründungszentren.</strong> Wer Material in Kursen oder
      Beratungen einsetzen möchte, braucht eine Lizenz statt eines Einzelkaufs.
      <a href="kontakt.html">Schreib uns</a>.
    </div>
  </section>
</div>`;

const produkt = `
<div class="wrap">
  <nav class="krume" aria-label="Pfad"><a href="index.html">Start</a> ›
    <a href="material.html">Material</a> › <span>Gründer-Starterpaket</span></nav>
  <section class="eng" style="padding-top:8px">
    <div class="split oben" style="gap:48px">
      <div>
        <span class="eyebrow">Gründen und Selbstständigkeit</span>
        <h1>Gründer-Starterpaket</h1>
        <p class="lead">Sechs Blätter, die du ausdruckst, abhakst und zum Amt mitnimmst. Aus dem
          gleichen geprüften Stand wie das Video — nicht daneben geschrieben.</p>
        <div class="ill" style="margin:28px 0">${S.blaetter()}</div>

        <h2>Was drin ist</h2>
        <ul class="blattliste">
          ${D.BLAETTER.map(([t, u], i) =>
            `<li><i>${i + 1}</i><span><b>${t}</b> — ${u}</span></li>`).join("")}
        </ul>

        <h2 style="margin-top:38px">Dazu das Premiumvideo</h2>
        <p class="klein">Alle sieben Kapitel, 5:56, mit Untertiteln. Enthalten, ohne Aufpreis.</p>
        <div class="kapitel" style="margin-top:14px">
          ${D.KAPITEL.map(([n, t, z]) =>
            `<div><span class="nr">${n}</span><span>${t}</span><span class="zeit">${z}</span></div>`).join("")}
        </div>
      </div>

      <aside>
        <div class="karte hell" style="position:sticky;top:88px">
          <span class="eyebrow">Einmalkauf</span>
          <div class="preis">4,90 €<small> inkl. USt.</small></div>
          <ul class="liste check" style="margin:20px 0">
            <li>6 Blätter als PDF, sofort nach dem Kauf</li>
            <li>Premiumvideo, 7 Kapitel</li>
            <li>Aktualisierungen dieses Themas inklusive</li>
            <li>Kein Abo, keine Verlängerung</li>
          </ul>
          <a class="btn btn-p btn-voll" href="warenkorb.html">Jetzt kaufen</a>
          <p class="mini" style="margin:14px 0 0">Zahlung im Prototyp ohne Funktion. Später über
            Gumroad beziehungsweise den eigenen Shop.</p>
          <hr style="border:0;border-top:1px solid var(--linie);margin:20px 0">
          <p class="mini" style="margin:0"><b>Widerrufsrecht.</b> Bei digitalen Inhalten erlischt es,
            sobald du dem sofortigen Beginn des Downloads ausdrücklich zustimmst. Der Hinweis
            erscheint vor dem Kauf. <a href="widerruf.html">Mehr dazu</a></p>
        </div>
        <div class="karte gruen" style="margin-top:18px">
          <h3 style="font-size:17px">Mehrere Themen?</h3>
          <p class="klein" style="margin:0">Wer mehr als ein Thema braucht, fährt mit dem Abo für
            4,99 € im Monat günstiger — darin ist alles Material enthalten.
            <a href="hilfe.html">Wie das funktioniert</a></p>
        </div>
      </aside>
    </div>
  </section>
</div>`;

const warenkorb = `
<div class="wrap schmal">
  <nav class="krume" aria-label="Pfad"><a href="index.html">Start</a> ›
    <a href="produkt-starterpaket.html">Starterpaket</a> › <span>Kasse</span></nav>
  <section class="eng" style="padding-top:8px">
    <div class="balken" aria-hidden="true"><div class="an"></div><div></div><div></div></div>
    <h1>Kasse</h1>

    <div class="karte hell" style="margin:26px 0">
      <div style="display:flex;justify-content:space-between;gap:18px;flex-wrap:wrap">
        <div>
          <b>Gründer-Starterpaket</b>
          <p class="mini" style="margin:4px 0 0">6 Blätter als PDF · Premiumvideo · Einmalkauf</p>
        </div>
        <div class="preis" style="font-size:26px">4,90 €</div>
      </div>
      <hr style="border:0;border-top:1px solid var(--linie);margin:18px 0">
      <div style="display:flex;justify-content:space-between;font-size:14.5px;color:var(--grau)">
        <span>enthaltene Umsatzsteuer (19 %)</span><span>0,78 €</span>
      </div>
      <div style="display:flex;justify-content:space-between;font-weight:700;margin-top:8px">
        <span>Gesamt</span><span>4,90 €</span>
      </div>
    </div>

    <form data-attrappe>
      <h2 style="font-size:22px">Deine Angaben</h2>
      <div class="feld">
        <label for="mail">E-Mail-Adresse</label>
        <input id="mail" type="email" autocomplete="email" placeholder="du@beispiel.de" required>
        <span class="hilf">An diese Adresse geht der Download-Link. Ein Konto brauchst du nicht.</span>
      </div>
      <div class="feld">
        <label for="land">Land</label>
        <select id="land"><option>Deutschland</option><option>Österreich</option><option>Schweiz</option></select>
      </div>

      <h2 style="font-size:22px;margin-top:32px">Zahlung</h2>
      <div class="gitter g3" style="gap:12px;margin-bottom:20px">
        <label class="karte rand" style="padding:16px;cursor:pointer;display:flex;gap:11px;align-items:center">
          <input type="radio" name="zahl" checked style="accent-color:var(--petrol)"> PayPal</label>
        <label class="karte rand" style="padding:16px;cursor:pointer;display:flex;gap:11px;align-items:center">
          <input type="radio" name="zahl" style="accent-color:var(--petrol)"> Kreditkarte</label>
        <label class="karte rand" style="padding:16px;cursor:pointer;display:flex;gap:11px;align-items:center">
          <input type="radio" name="zahl" style="accent-color:var(--petrol)"> Lastschrift</label>
      </div>

      <div class="zustimmung">
        <input id="wr" type="checkbox" required>
        <label for="wr">Ich verlange ausdrücklich, dass ihr mit der Ausführung vor Ablauf der
          Widerrufsfrist beginnt. Mir ist bekannt, dass mein Widerrufsrecht mit dem Beginn des
          Downloads erlischt.</label>
      </div>
      <div class="zustimmung">
        <input id="agb" type="checkbox" required>
        <label for="agb">Ich habe die <a href="agb.html">AGB</a> und die
          <a href="datenschutz.html">Datenschutzerklärung</a> gelesen.</label>
      </div>

      <button class="btn btn-p btn-voll" type="submit">Kaufen und herunterladen · 4,90 €</button>
      <div class="meldung" data-meldung hidden tabindex="-1">
        <strong>Prototyp.</strong> Hier würde die Zahlung starten. Zur Ansicht der Bestätigungsseite:
        <a href="kaufbestaetigung.html">Bestätigung öffnen</a>.
      </div>
      <p class="mini" style="margin-top:16px">Die Angabe zum Widerruf ist Pflicht und muss vor dem
        Kauf abgefragt werden — nicht danach.</p>
    </form>
  </section>
</div>`;

const bestaetigung = `
<div class="wrap schmal">
  <section class="eng" style="text-align:center;padding-top:60px">
    <div style="width:110px;margin:0 auto 24px">${S.siegel()}</div>
    <h1>Fertig. Viel Erfolg beim Amt.</h1>
    <p class="lead" style="margin:0 auto 30px">Dein Material liegt bereit. Den Link haben wir
      zusätzlich an deine E-Mail-Adresse geschickt — er läuft nicht ab.</p>
    <div class="knopfreihe" style="justify-content:center">
      <a class="btn btn-p" href="konto-material.html">Material öffnen</a>
      <a class="btn btn-g" href="thema-gewerbe-anmelden.html">Zum Thema</a>
    </div>
    <div class="karte gruen" style="margin-top:44px;text-align:left">
      <h3>Eine Sache noch</h3>
      <p class="klein" style="margin:0 0 16px">Willst du erinnert werden, wenn eine Frist ansteht?
        Wir schicken dir dann eine kurze Mail — keine Werbung, nur die Fristen deines Themas.</p>
      <a class="btn btn-s" href="konto-fristen.html">Fristen aktivieren</a>
    </div>
  </section>
</div>`;

module.exports = { material, produkt, warenkorb, bestaetigung };

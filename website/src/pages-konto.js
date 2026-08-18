const S = require("./svg.js");
const { kontoNav } = require("./layout.js");

const login = `
<div class="wrap">
  <section class="eng" style="padding-top:56px">
    <div class="formkarte">
      <h1 style="font-size:30px;margin-bottom:8px">Anmelden</h1>
      <p class="klein">Wir arbeiten ohne Passwort. Du bekommst einen Link per E-Mail und bist damit
        angemeldet — nichts zu merken, nichts zu verlieren.</p>
      <form data-attrappe style="margin-top:22px">
        <div class="feld">
          <label for="lmail">E-Mail-Adresse</label>
          <input id="lmail" type="email" autocomplete="email" placeholder="du@beispiel.de" required>
          <span class="hilf">Dieselbe Adresse, mit der du gekauft hast.</span>
        </div>
        <button class="btn btn-s btn-voll" type="submit">Anmeldelink schicken</button>
        <div class="meldung" data-meldung hidden tabindex="-1">
          <strong>Prototyp.</strong> Die Bestätigungsseite:
          <a href="login-gesendet.html">weiter</a>.
        </div>
      </form>
      <hr style="border:0;border-top:1px solid var(--linie);margin:26px 0">
      <p class="mini" style="margin:0">Noch nichts gekauft?
        <a href="material.html">Material ansehen</a> — ein Konto entsteht automatisch mit dem
        ersten Kauf.</p>
    </div>
    <p class="mini" style="text-align:center;margin-top:22px">Mit der Anmeldung gilt unsere
      <a href="datenschutz.html">Datenschutzerklärung</a>.</p>
  </section>
</div>`;

const gesendet = `
<div class="wrap">
  <section class="eng" style="padding-top:56px">
    <div class="formkarte" style="text-align:center">
      <div style="width:92px;margin:0 auto 20px">${S.siegel()}</div>
      <h1 style="font-size:28px;margin-bottom:8px">Schau in dein Postfach</h1>
      <p class="klein">Wir haben dir einen Anmeldelink geschickt. Er gilt 30 Minuten und lässt sich
        nur einmal verwenden.</p>
      <a class="btn btn-p btn-voll" href="konto.html" style="margin-top:18px">Zum Konto (Prototyp)</a>
      <p class="mini" style="margin:16px 0 0">Keine Mail bekommen? Prüfe den Spam-Ordner oder
        <a href="login.html">fordere einen neuen Link an</a>.</p>
    </div>
  </section>
</div>`;

const kontoRahmen = (aktiv, inhalt) => `
<div class="wrap">
  <nav class="krume" aria-label="Pfad"><a href="index.html">Start</a> › <span>Mein Bereich</span></nav>
  <section class="eng" style="padding-top:10px">
    <div class="konto">
      ${kontoNav(aktiv)}
      <div>${inhalt}</div>
    </div>
  </section>
</div>`;

const konto = kontoRahmen("konto.html", `
  <div style="display:flex;gap:18px;align-items:center;margin-bottom:28px;flex-wrap:wrap">
    <div style="width:64px;flex:none">${S.avatar()}</div>
    <div>
      <h1 style="font-size:30px;margin:0">Willkommen zurück</h1>
      <p class="klein" style="margin:2px 0 0">angemeldet als <b>du@beispiel.de</b></p>
    </div>
  </div>

  <div class="werte">
    <div class="wert"><div class="z">1</div><div class="l">gekauftes Material</div></div>
    <div class="wert"><div class="z">2</div><div class="l">Fristen aktiv</div></div>
    <div class="wert"><div class="z">7</div><div class="l">Kapitel freigeschaltet</div></div>
  </div>

  <h2 style="margin-top:40px">Als Nächstes dran</h2>
  <div class="gitter" style="gap:12px">
    <div class="frist bald">
      <div class="tag">in 9<br>Tagen</div>
      <div><b>Fragebogen zur steuerlichen Erfassung</b>
        <p class="mini" style="margin:2px 0 0">Nach der Gewerbeanmeldung fällig. Über ELSTER.</p></div>
      <a class="btn btn-g" href="konto-fristen.html" style="padding:9px 18px;font-size:14px">Ansehen</a>
    </div>
    <div class="frist">
      <div class="tag">in 84<br>Tagen</div>
      <div><b>Erste Umsatzsteuer-Voranmeldung prüfen</b>
        <p class="mini" style="margin:2px 0 0">Nur relevant, wenn keine Kleinunternehmerregelung gilt.</p></div>
      <a class="btn btn-g" href="konto-fristen.html" style="padding:9px 18px;font-size:14px">Ansehen</a>
    </div>
  </div>

  <h2 style="margin-top:40px">Dein Material</h2>
  <a class="karte hell" href="konto-material.html" style="display:flex;gap:20px;align-items:center;justify-content:space-between;flex-wrap:wrap">
    <div><b>Gründer-Starterpaket</b>
      <p class="mini" style="margin:3px 0 0">6 Blätter · gekauft am 12.08.2026 · Stand offen</p></div>
    <span class="chip">Öffnen</span>
  </a>

  <div class="hinweis" style="margin-top:34px"><strong>Prototyp.</strong> Alle Daten auf dieser
    Seite sind erfunden. Es gibt noch keinen Server, kein Konto und keine Anmeldung.</div>
`);

const kontoMaterial = kontoRahmen("konto-material.html", `
  <h1 style="font-size:30px">Meine Materialien</h1>
  <p class="klein">Alles, was du gekauft hast. Aktualisierungen sind enthalten — wenn wir ein Blatt
    überarbeiten, findest du hier die neue Fassung.</p>

  <div class="karte hell" style="margin-top:26px">
    <div style="display:flex;gap:20px;justify-content:space-between;align-items:start;flex-wrap:wrap">
      <div>
        <span class="chip">Gekauft am 12.08.2026</span>
        <h3 style="margin:12px 0 4px">Gründer-Starterpaket</h3>
        <p class="mini" style="margin:0">Stand: offen — vor Fachprüfung</p>
      </div>
      <a class="btn btn-p" href="#" style="padding:11px 22px;font-size:15px">Alles als PDF</a>
    </div>
    <div class="kapitel" style="margin-top:20px">
      <div><span class="nr">1</span><span>Checkliste Gewerbeanmeldung</span><span class="zeit">PDF</span></div>
      <div><span class="nr">2</span><span>Formulierungshilfe Tätigkeit</span><span class="zeit">PDF</span></div>
      <div><span class="nr">3</span><span>Unterlagen-Übersicht</span><span class="zeit">PDF</span></div>
      <div><span class="nr">4</span><span>Was danach kommt</span><span class="zeit">PDF</span></div>
      <div><span class="nr">5</span><span>Selbstcheck</span><span class="zeit">PDF</span></div>
      <div><span class="nr">6</span><span>Angebot oder Rechnung?</span><span class="zeit">PDF</span></div>
    </div>
  </div>

  <div class="karte gruen" style="margin-top:22px">
    <h3 style="font-size:18px">Premiumvideo freigeschaltet</h3>
    <p class="klein" style="margin:0 0 16px">Sieben Kapitel, 5:56, mit Untertiteln.</p>
    <div class="videoflaeche quer" style="aspect-ratio:16/9;max-width:420px">
      <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <ellipse cx="150" cy="286" rx="82" ry="12" fill="#E7E1D4"/>
        ${S.figur(30, 8, 0.72)}
      </svg>
      <span class="abspiel" aria-hidden="true">▶</span>
    </div>
  </div>
`);

const kontoFristen = kontoRahmen("konto-fristen.html", `
  <h1 style="font-size:30px">Meine Fristen</h1>
  <p class="klein" style="max-width:60ch">Du sagst uns, wann du angemeldet hast — wir erinnern dich
    an das, was daraus folgt. Eine kurze Mail, keine Werbung, jederzeit abschaltbar.</p>

  <div class="karte hell" style="margin-top:26px">
    <h3 style="font-size:18px">Startpunkt</h3>
    <form data-attrappe>
      <div class="feld">
        <label for="dat">Datum der Gewerbeanmeldung</label>
        <input id="dat" type="date" value="2026-08-12">
      </div>
      <div class="zustimmung">
        <input id="erinn" type="checkbox" checked>
        <label for="erinn">Erinnerungen per E-Mail schicken</label>
      </div>
      <button class="btn btn-s" type="submit">Speichern</button>
      <div class="meldung" data-meldung hidden tabindex="-1"><strong>Prototyp.</strong>
        Es wird nichts gespeichert.</div>
    </form>
  </div>

  <h2 style="margin-top:38px">Daraus ergibt sich</h2>
  <div class="gitter" style="gap:12px">
    <div class="frist bald"><div class="tag">in 9<br>Tagen</div>
      <div><b>Fragebogen zur steuerlichen Erfassung</b>
        <p class="mini" style="margin:2px 0 0">Elektronisch über ELSTER einzureichen.</p></div>
      <span class="chip warn">bald</span></div>
    <div class="frist"><div class="tag">in 84<br>Tagen</div>
      <div><b>Umsatzsteuer-Voranmeldung prüfen</b>
        <p class="mini" style="margin:2px 0 0">Entfällt bei Kleinunternehmerregelung.</p></div>
      <span class="chip grau">geplant</span></div>
    <div class="frist"><div class="tag">in 141<br>Tagen</div>
      <div><b>Rücklage für Steuern prüfen</b>
        <p class="mini" style="margin:2px 0 0">Vor dem Jahreswechsel, damit das zweite Jahr nicht überrascht.</p></div>
      <span class="chip grau">geplant</span></div>
  </div>

  <div class="hinweis" style="margin-top:30px"><strong>Kein Fristenkalender im Rechtssinn.</strong>
    Die Erinnerungen sind eine Gedächtnisstütze und ersetzen keine Steuerberatung. Verbindliche
    Fristen nennt dir dein Finanzamt.</div>
`);

const kontoEinstellungen = kontoRahmen("konto-einstellungen.html", `
  <h1 style="font-size:30px">Einstellungen</h1>

  <div class="karte hell" style="margin-top:24px">
    <h3 style="font-size:18px">Konto</h3>
    <form data-attrappe>
      <div class="feld">
        <label for="email2">E-Mail-Adresse</label>
        <input id="email2" type="email" value="du@beispiel.de">
        <span class="hilf">An diese Adresse gehen Anmeldelinks und Download-Links.</span>
      </div>
      <button class="btn btn-g" type="submit">Ändern</button>
      <div class="meldung" data-meldung hidden tabindex="-1"><strong>Prototyp.</strong> Ohne Funktion.</div>
    </form>
  </div>

  <div class="karte hell" style="margin-top:20px">
    <h3 style="font-size:18px">Nachrichten</h3>
    <div class="zustimmung"><input id="n1" type="checkbox" checked>
      <label for="n1"><b>Fristen-Erinnerungen</b><br><span class="mini">Nur zu deinen eigenen Themen.</span></label></div>
    <div class="zustimmung"><input id="n2" type="checkbox">
      <label for="n2"><b>Newsletter</b><br><span class="mini">Etwa einmal im Monat, wenn ein neues Thema fertig ist.</span></label></div>
    <div class="zustimmung"><input id="n3" type="checkbox" checked>
      <label for="n3"><b>Aktualisierungen</b><br><span class="mini">Wenn sich ein Material ändert, das du gekauft hast.</span></label></div>
  </div>

  <div class="karte hell" style="margin-top:20px">
    <h3 style="font-size:18px">Abo</h3>
    <p class="klein">Du hast kein laufendes Abo. Deine Käufe sind Einmalkäufe und laufen nicht ab.</p>
    <p class="mini" style="margin:0">Falls du später ein Abo abschließt: Die Kündigung ist genauso
      sichtbar wie der Abschluss — ein Klick auf <a href="kuendigung.html">Vertrag kündigen</a>,
      ohne Anruf, ohne Begründung.</p>
  </div>

  <div class="karte rand" style="margin-top:20px">
    <h3 style="font-size:18px">Daten</h3>
    <p class="klein">Du kannst jederzeit eine Kopie deiner Daten anfordern oder dein Konto löschen.
      Gekaufte Materialien bleiben dir als Download erhalten.</p>
    <div class="knopfreihe" style="margin-top:14px">
      <button class="btn btn-g" type="button">Daten anfordern</button>
      <button class="btn btn-g" type="button">Konto löschen</button>
    </div>
  </div>
`);

module.exports = { login, gesendet, konto, kontoMaterial, kontoFristen, kontoEinstellungen };

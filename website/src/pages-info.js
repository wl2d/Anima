const S = require("./svg.js");
const D = require("./daten.js");

const soArbeiten = `
<div class="wrap">
  <nav class="krume" aria-label="Pfad"><a href="index.html">Start</a> › <span>So arbeiten wir</span></nav>
  <section class="eng" style="padding-top:14px">
    <div class="split oben">
      <div>
        <h1>So arbeiten wir</h1>
        <p class="lead">Wir erklären, wie etwas funktioniert — nicht, was jemand denken soll.
          Das ist keine Floskel, sondern die Regel, an der wir jeden Satz messen.</p>
      </div>
      <div style="max-width:180px;justify-self:center">${S.siegel()}</div>
    </div>

    <div class="gitter g2 g2f" style="margin-top:40px">
      <div class="karte gruen"><h3>Fachlich geprüft</h3><p class="klein" style="margin:0">Jedes
        Thema zu Steuer- und Rechtsfragen wird vor der Veröffentlichung von einer Fachperson
        geprüft. Name und Datum stehen sichtbar auf der Seite, nicht im Kleingedruckten.</p></div>
      <div class="karte gruen"><h3>Mit Datum und Wiedervorlage</h3><p class="klein" style="margin:0">
        Jede Seite trägt ein Stand-Datum und ein Datum für die nächste Prüfung. Ändert sich die
        Rechtslage, ändern wir das Thema — statt es stehen zu lassen.</p></div>
      <div class="karte hell"><h3>Keine Zahl ohne Beleg</h3><p class="klein" style="margin:0">
        Gebühren, Fristen und Grenzwerte stehen nur dann bei uns, wenn die Prüfung sie belegt hat.
        Sonst sagen wir „die Gebühr deiner Kommune“ — und nicht einen erfundenen Betrag.</p></div>
      <div class="karte hell"><h3>Regionale Unterschiede</h3><p class="klein" style="margin:0">
        Deutschland ist kommunal organisiert. Wo sich Verfahren von Ort zu Ort unterscheiden, sagen
        wir das — auch wenn eine glatte Antwort besser klingen würde.</p></div>
      <div class="karte hell"><h3>Keine Werbung</h3><p class="klein" style="margin:0">Wir erklären
        unter anderem, wie man unseriöse Angebote erkennt. Bannerwerbung daneben wäre absurd.
        Empfehlungen von Partnern kennzeichnen wir und legen die Kriterien offen.</p></div>
      <div class="karte hell"><h3>Keine Einzelfallberatung</h3><p class="klein" style="margin:0">
        Wir geben allgemeine Information. Beratung im Einzelfall dürfen und wollen wir nicht
        leisten — dafür verweisen wir an Steuerberatung oder Anwaltschaft.</p></div>
    </div>

    <h2 style="margin-top:52px">Was hinter jedem Thema steht</h2>
    <div class="tw"><table>
      <thead><tr><th>Schritt</th><th>Wer</th><th>Ergebnis</th></tr></thead>
      <tbody>
        <tr><td>Recherche und Skript</td><td>Redaktion</td><td>Entwurf mit offenen Prüfpunkten</td></tr>
        <tr><td>Fachprüfung</td><td>Berufsträger</td><td>Belege — oder die Formulierung wird gestrichen</td></tr>
        <tr><td>Produktion</td><td>Redaktion</td><td>Video, Material, Portalseite aus einer Quelle</td></tr>
        <tr><td>Endkontrolle</td><td>Redaktion</td><td>Freigabe, Stand-Datum wird gesetzt</td></tr>
        <tr><td>Wiedervorlage</td><td>Redaktion</td><td>Erneute Prüfung zum hinterlegten Datum</td></tr>
      </tbody>
    </table></div>
    <p class="klein">Der letzte Schritt fehlt in den meisten Ratgeberangeboten. Er ist der Grund,
      warum man uns Jahre später noch glauben kann.</p>
  </section>
</div>`;

const ueberUns = `
<div class="wrap">
  <nav class="krume" aria-label="Pfad"><a href="index.html">Start</a> › <span>Über uns</span></nav>
  <section class="eng" style="padding-top:14px">
    <div class="split oben">
      <div>
        <h1>Über uns</h1>
        <p class="lead">Wir machen Erklärvideos und Material für Erwachsene, die etwas erledigen
          müssen und nicht wissen, wo sie anfangen sollen.</p>
        <p>Der Anlass war banal: Wer heute etwas über Behörden, Steuern oder Verträge wissen will,
          findet entweder Amtsdeutsch oder Empörung. Beides hilft nicht weiter, wenn man
          nächste Woche einen Termin hat.</p>
        <p>Also erklären wir es so, wie ein Bekannter es erklären würde, der die Sache schon einmal
          gemacht hat — ruhig, vollständig und ohne den Eindruck zu erwecken, man müsse sich für
          seine Frage schämen.</p>
      </div>
      <div class="ill">${S.heldSzene()}</div>
    </div>

    <div class="split" style="margin-top:56px">
      <div class="karte gruen">
        <h3>Kuno</h3>
        <p class="klein" style="margin:0">Unsere Erklärfigur. Etwa 45, ruhig, trocken-humorvoll,
          erklärt lieber das Prinzip hinter einer Regel als nur die Regel. Es gibt bewusst nur
          eine Figur — sie muss über hunderte Aufnahmen hinweg dieselbe bleiben.</p>
      </div>
      <div class="karte hell">
        <h3>MA Lionsgroup Service GmbH</h3>
        <p class="klein" style="margin:0">Herausgeberin und Verantwortliche für alle Inhalte.
          Vollständige Angaben im <a href="impressum.html">Impressum</a>.</p>
      </div>
    </div>

    <div class="karte" style="margin-top:34px;background:var(--petrol);color:var(--flaeche);padding:44px">
      <p class="zitat" style="margin:0;color:var(--flaeche);max-width:26ch">Wir erklären, wie etwas
        funktioniert — nicht, was jemand denken soll.</p>
    </div>
  </section>
</div>`;

const hilfe = `
<div class="wrap schmal">
  <nav class="krume" aria-label="Pfad"><a href="index.html">Start</a> › <span>Hilfe</span></nav>
  <section class="eng" style="padding-top:14px">
    <h1>Häufige Fragen</h1>
    <p class="lead">Wenn deine Frage hier nicht steht: <a href="kontakt.html">schreib uns</a>.</p>
    <div style="margin-top:34px">
      ${D.FRAGEN.map(([f, a]) => `<div class="klapp">
        <button type="button" data-klapp>${f}</button>
        <div><p>${a}</p></div>
      </div>`).join("")}
    </div>
    <div class="hinweis" style="margin-top:34px"><strong>Eine Frage können wir nie beantworten:</strong>
      „Was gilt in meinem Fall?“ Das wäre Beratung im Einzelfall, und die dürfen wir nicht leisten.
      Für solche Fragen brauchst du eine Steuerberatung oder eine Anwältin.</div>
  </section>
</div>`;

const newsletter = `
<div class="wrap schmal">
  <nav class="krume" aria-label="Pfad"><a href="index.html">Start</a> › <span>Newsletter</span></nav>
  <section class="eng" style="padding-top:14px">
    <h1>Newsletter</h1>
    <p class="lead">Etwa einmal im Monat, wenn ein neues Thema fertig geprüft ist. Kein Verkauf,
      keine Rabattschlacht, kein „letzte Chance“.</p>
    <div class="formkarte" style="margin:34px 0 0;max-width:none">
      <form data-attrappe>
        <div class="feld">
          <label for="nmail">E-Mail-Adresse</label>
          <input id="nmail" type="email" placeholder="du@beispiel.de" required autocomplete="email">
        </div>
        <div class="zustimmung">
          <input id="nz" type="checkbox" required>
          <label for="nz">Ich möchte den Newsletter erhalten und habe die
            <a href="datenschutz.html">Datenschutzerklärung</a> gelesen. Abmeldung jederzeit über
            den Link in jeder Mail.</label>
        </div>
        <button class="btn btn-p btn-voll" type="submit">Anmelden</button>
        <div class="meldung" data-meldung hidden tabindex="-1"><strong>Prototyp.</strong>
          Später folgt hier die Bestätigungsmail des Double-Opt-in.</div>
      </form>
    </div>
    <div class="gitter g3" style="margin-top:34px">
      <div class="karte rand"><h4>Was drinsteht</h4><p class="mini" style="margin:0">Das neue Thema,
        eine Frist, die bald ansteht, und ein Fehler, den wir oft sehen.</p></div>
      <div class="karte rand"><h4>Wie oft</h4><p class="mini" style="margin:0">Etwa monatlich.
        Nie mehr als zweimal im Monat.</p></div>
      <div class="karte rand"><h4>Double Opt-in</h4><p class="mini" style="margin:0">Du bekommst
        zuerst eine Bestätigungsmail. Ohne Klick darin schicken wir nichts.</p></div>
    </div>
  </section>
</div>`;

const kontakt = `
<div class="wrap schmal">
  <nav class="krume" aria-label="Pfad"><a href="index.html">Start</a> › <span>Kontakt</span></nav>
  <section class="eng" style="padding-top:14px">
    <h1>Kontakt</h1>
    <p class="lead">Fragen zum Material, zu einer Lizenz oder ein Fehler, den wir übersehen haben —
      alles willkommen.</p>
    <div class="hinweis" style="margin:26px 0"><strong>Keine Einzelfallberatung.</strong>
      Fragen wie „Muss ich in meinem Fall ein Gewerbe anmelden?“ dürfen wir nicht beantworten.
      Wir verweisen dann an eine Steuerberatung oder Anwaltschaft — das ist keine Unfreundlichkeit,
      sondern Vorschrift.</div>
    <div class="formkarte" style="max-width:none">
      <form data-attrappe>
        <div class="feld"><label for="kname">Name</label><input id="kname" autocomplete="name"></div>
        <div class="feld"><label for="kmail">E-Mail</label><input id="kmail" type="email" required autocomplete="email"></div>
        <div class="feld">
          <label for="kthema">Anliegen</label>
          <select id="kthema">
            <option>Frage zum Material</option><option>Fehler gemeldet</option>
            <option>Lizenz für Beratung oder Kurse</option><option>Presse</option><option>Sonstiges</option>
          </select>
        </div>
        <div class="feld"><label for="ktext">Nachricht</label><textarea id="ktext" rows="6" required></textarea></div>
        <div class="zustimmung"><input id="kz" type="checkbox" required>
          <label for="kz">Ich habe die <a href="datenschutz.html">Datenschutzerklärung</a> gelesen.</label></div>
        <button class="btn btn-s btn-voll" type="submit">Nachricht senden</button>
        <div class="meldung" data-meldung hidden tabindex="-1"><strong>Prototyp.</strong>
          Es wird nichts versendet.</div>
      </form>
    </div>
    <p class="mini" style="margin-top:22px">Postanschrift und Vertretungsberechtigte stehen im
      <a href="impressum.html">Impressum</a>.</p>
  </section>
</div>`;

const nichtGefunden = `
<div class="wrap schmal">
  <section class="eng" style="padding-top:70px;text-align:center">
    <div style="max-width:300px;margin:0 auto 26px">${S.weiche()}</div>
    <h1>Diese Seite gibt es nicht</h1>
    <p class="lead" style="margin:0 auto 28px">Vermutlich ein alter Link. Die Themen findest du
      über die Übersicht.</p>
    <div class="knopfreihe" style="justify-content:center">
      <a class="btn btn-p" href="themen.html">Zu den Themen</a>
      <a class="btn btn-g" href="index.html">Zur Startseite</a>
    </div>
  </section>
</div>`;

module.exports = { soArbeiten, ueberUns, hilfe, newsletter, kontakt, nichtGefunden };

const S = require("./svg.js");
const D = require("./daten.js");
const { kontoNav } = require("./layout.js");

const weltKarte = (w) => {
  const [href, name, text, zahl, frei] = w;
  const inhalt = `<div class="eyebrow" style="margin-bottom:10px">${zahl}</div>
      <h3>${name}</h3><p class="klein" style="margin:0">${text}</p>`;
  return frei
    ? `<a class="karte gruen" href="${href}">${inhalt}</a>`
    : `<div class="karte rand">${inhalt}</div>`;
};

/* ==================== START ==================== */
const start = `
<section>
  <div class="wrap split">
    <div>
      <span class="eyebrow">Erklärt für Erwachsene</span>
      <h1>Der Papierkram erklärt sich nicht von selbst.</h1>
      <p class="lead">Behörden, Steuern, Verträge, Versicherung. Kuno geht mit dir Schritt für
        Schritt durch — vollständig, geprüft, mit Datum. Am Ende steht genau eine Sache, die du
        als Nächstes tust.</p>
      <div class="knopfreihe">
        <a class="btn btn-p" href="thema-gewerbe-anmelden.html">Gewerbe anmelden ansehen</a>
        <a class="btn btn-g" href="themen.html">Alle Themen</a>
      </div>
      <div class="band">
        <span><i class="hk">✓</i> Fachlich geprüft</span>
        <span><i class="hk">✓</i> Mit Stand-Datum</span>
        <span><i class="hk">✓</i> Ohne Werbung</span>
      </div>
    </div>
    <div class="ill">${S.heldSzene()}</div>
  </div>
</section>

<section class="trenn">
  <div class="wrap">
    <span class="eyebrow">So läuft das hier</span>
    <h2>Drei Schritte, kein Abo-Zwang</h2>
    <div class="gitter g3" style="margin-top:30px">
      <div class="karte hell">
        <h3>1 · Kurz ansehen</h3>
        <p class="klein" style="margin:0">Das Kurzvideo beantwortet die Grundfrage in 60 Sekunden.
          Kostenlos und vollständig — kein abgeschnittener Teaser.</p>
      </div>
      <div class="karte hell">
        <h3>2 · Tief einsteigen</h3>
        <p class="klein" style="margin:0">Die vollständige Anleitung mit allen Sonderfällen, dem
          häufigsten Rückläufer beim Amt und den sieben typischen Fehlern.</p>
      </div>
      <div class="karte gruen">
        <h3>3 · Material mitnehmen</h3>
        <p class="klein" style="margin:0">Checklisten und Vorlagen zum Ausdrucken. Einmal 4,90 €,
          dauerhaft deins. Kein Abo nötig.</p>
      </div>
    </div>
  </div>
</section>

<section class="trenn">
  <div class="wrap">
    <div style="display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap">
      <div>
        <span class="eyebrow">Zuletzt veröffentlicht</span>
        <h2>Aktuelle Themen</h2>
      </div>
      <a class="btn btn-g" href="themen.html" style="font-size:15px;padding:11px 22px">Alle Themen</a>
    </div>
    <div class="gitter g3" style="margin-top:30px">
      <a class="karte hell" href="thema-gewerbe-anmelden.html">
        <span class="chip">Gründen und Selbstständigkeit</span>
        <h3 style="margin-top:14px">Gewerbe anmelden</h3>
        <p class="klein" style="margin:0">Gewerbe oder freier Beruf, welches Amt, welche Unterlagen —
          und was danach auf dich zukommt.</p>
      </a>
      <div class="karte rand">
        <span class="chip grau">In Arbeit</span>
        <h3 style="margin-top:14px">Fragebogen zur steuerlichen Erfassung</h3>
        <p class="klein" style="margin:0">Der Brief, der nach der Anmeldung kommt — und die
          vielleicht teuerste Zahl deines ersten Jahres.</p>
      </div>
      <div class="karte rand">
        <span class="chip grau">In Arbeit</span>
        <h3 style="margin-top:14px">Kleinunternehmerregelung</h3>
        <p class="klein" style="margin:0">Wann sich der Verzicht lohnt — und wann er dich Geld kostet.</p>
      </div>
    </div>
  </div>
</section>

<section class="trenn">
  <div class="wrap split">
    <div class="ill">${S.blaetter()}</div>
    <div>
      <span class="eyebrow">Material</span>
      <h2>Das, was du am Schreibtisch brauchst</h2>
      <p>Zu jedem Thema gibt es ein Bündel aus sechs Blättern: Checkliste, Formulierungshilfe,
        Mitnahmeblatt für den Termin, Fristenkalender, Selbstcheck — und ein Blatt zu der Falle,
        von der du noch nichts weißt.</p>
      <p class="klein">Einmalkauf, kein Abo, kein Ablaufdatum. Aus demselben geprüften Stand wie
        das Video.</p>
      <div class="knopfreihe">
        <a class="btn btn-s" href="produkt-starterpaket.html">Starterpaket ansehen · 4,90 €</a>
        <a class="btn btn-g" href="material.html">Alles Material</a>
      </div>
    </div>
  </div>
</section>

<section class="trenn">
  <div class="wrap">
    <span class="eyebrow">Sechs Lebenslagen</span>
    <h2>Themenwelten</h2>
    <div class="gitter g3 g3f" style="margin-top:30px">${D.WELTEN.map(weltKarte).join("")}</div>
  </div>
</section>

<section class="trenn">
  <div class="wrap">
    <div class="karte gruen" style="padding:44px;display:grid;grid-template-columns:auto 1fr;gap:34px;align-items:center">
      <div style="width:110px;flex:none">${S.siegel()}</div>
      <div>
        <span class="eyebrow">Warum du uns glauben kannst</span>
        <p class="zitat" style="max-width:32ch;margin:0 0 14px">Jedes Thema trägt ein Datum und
          einen Namen.</p>
        <p class="klein" style="margin:0 0 20px;max-width:60ch">Vor der Veröffentlichung prüft eine
          Fachperson den Inhalt. Auf jeder Seite steht, wann das war, wer geprüft hat und wann
          erneut geprüft wird.</p>
        <a class="btn btn-g" href="so-arbeiten-wir.html">So arbeiten wir</a>
      </div>
    </div>
  </div>
</section>`;

/* ==================== THEMENWELTEN ==================== */
const themen = `
<div class="wrap">
  <nav class="krume" aria-label="Pfad"><a href="index.html">Start</a> › <span>Themen</span></nav>
  <section class="eng" style="padding-top:14px">
    <h1>Themenwelten</h1>
    <p class="lead">Sechs Lebenslagen. Die Namen sind absichtlich schlicht — sie sagen, was drin
      ist. Ein poetischer Reihentitel gewinnt keine Suchanfrage.</p>
    <div class="gitter g3 g3f" style="margin-top:34px">${D.WELTEN.map(weltKarte).join("")}</div>
    <div class="merk" style="margin-top:34px">
      <strong>Reihenfolge statt Playlist.</strong> Innerhalb einer Themenwelt bauen die Themen
      aufeinander auf und folgen dem echten Ablauf. Du kannst von oben nach unten durchgehen.
    </div>
  </section>
</div>`;

/* ==================== REIHE ==================== */
const reihe = `
<div class="wrap">
  <nav class="krume" aria-label="Pfad"><a href="index.html">Start</a> ›
    <a href="themen.html">Themen</a> › <span>Gründen und Selbstständigkeit</span></nav>
  <section class="eng" style="padding-top:14px">
    <div class="split oben">
      <div>
        <span class="eyebrow">Themenwelt · 10 Themen</span>
        <h1>Gründen und Selbstständigkeit</h1>
        <p class="lead">Von der ersten Prüffrage bis ins zweite Geschäftsjahr. Die Reihenfolge ist
          die echte Prozessreihenfolge — genau das ist der Unterschied zu einer Playlist.</p>
      </div>
      <div class="ill">${S.zeitstrahl()}</div>
    </div>
    <div class="kapitel" style="margin-top:38px">
      ${D.REIHE_GRUENDEN.map(([t, u, href], i) => href
        ? `<a href="${href}"><span class="nr">${i + 1}</span>
             <span><b>${t}</b><br><span class="mini">${u}</span></span>
             <span class="zeit">verfügbar</span></a>`
        : `<div class="aus"><span class="nr">${i + 1}</span>
             <span><b>${t}</b><br><span class="mini">${u}</span></span>
             <span class="zeit">in Arbeit</span></div>`).join("")}
    </div>
    <p class="mini" style="margin-top:18px">Themen ohne Datum sind noch nicht geprüft und deshalb
      nicht veröffentlicht. Neue Themen kündigen wir im
      <a href="newsletter.html">Newsletter</a> an.</p>
  </section>
</div>`;

/* ==================== THEMENSEITE ==================== */
const thema = `
<div class="wrap">
  <nav class="krume" aria-label="Pfad"><a href="index.html">Start</a> ›
    <a href="themen.html">Themen</a> ›
    <a href="reihe-gruenden.html">Gründen und Selbstständigkeit</a> ›
    <span>Gewerbe anmelden</span></nav>

  <section class="eng" style="padding-top:8px">
    <span class="eyebrow">Thema 1 von 10</span>
    <h1>Gewerbe anmelden — einfach erklärt</h1>
    <p class="lead" style="margin-bottom:24px">Die Anmeldung selbst ist schnell erledigt. Der
      Unterschied liegt darin, was du vorher klärst und was du danach nicht vergisst.</p>
    <div class="standleiste">
      <span><b>Stand:</b> offen — vor Fachprüfung</span>
      <span><b>Geprüft von:</b> —</span>
      <span><b>Nächste Prüfung:</b> —</span>
    </div>
  </section>

  <section class="trenn">
    <div class="split">
      <div>
        <span class="eyebrow">Kostenlos</span>
        <h2>Die kurze Antwort in 60 Sekunden</h2>
        <ol class="schritte" style="margin-top:22px">
          <li><b>Gewerbe oder freier Beruf?</b><span>Manche selbstständigen Tätigkeiten zählen zu
            den freien Berufen und werden nicht beim Gewerbeamt angemeldet.</span></li>
          <li><b>Zuständiges Amt finden</b><span>Zuständig ist die Gemeinde, in der dein Betrieb
            sitzt. Verfahren und Gebühr unterscheiden sich von Ort zu Ort.</span></li>
          <li><b>Unterlagen vorbereiten</b><span>In der Regel dein Ausweis und eine genaue
            Beschreibung deiner Tätigkeit.</span></li>
          <li><b>Anmelden und Gebühr zahlen</b><span>Danach bekommst du deine
            Anmeldebestätigung — scanne sie dir gleich ein.</span></li>
          <li><b>Wer erfährt sonst noch davon?</b><span>Mit dieser einen Anmeldung werden weitere
            Stellen über dich informiert. Deshalb kommt Post, mit der du nicht rechnest.</span></li>
        </ol>
      </div>
      <div class="vf-hoch" style="justify-self:center">${S.videoFlaeche("9 / 16")}
        <p class="mini" style="text-align:center;margin-top:12px">Kurzvideo · 60 s · kostenlos<br>
          Platzhalter im Prototyp</p>
      </div>
    </div>
  </section>

  <section class="trenn">
    <span class="eyebrow">Die vollständige Anleitung</span>
    <h2>Premiumvideo · 7 Kapitel · 5:56</h2>
    <p class="klein" style="max-width:58ch">Die Kapitelliste ist offen einsehbar. Du siehst also
      vorher, was drinsteht — und was du noch nicht weißt.</p>
    <div class="split oben" style="margin-top:26px;gap:38px">
      <div class="kapitel">
        ${D.KAPITEL.map(([n, t, z]) =>
          `<div><span class="nr">${n}</span><span>${t}</span><span class="zeit">${z}</span></div>`).join("")}
      </div>
      <div>
        <div class="karte hell">
          <span class="chip warn">Im Starterpaket enthalten</span>
          <h3 style="margin-top:14px">Video und Material zusammen</h3>
          <p class="klein">Das vollständige Video, alle sechs Blätter zum Ausdrucken und der
            Selbstcheck. Einmal 4,90 €, kein Abo, kein Ablaufdatum.</p>
          <a class="btn btn-p btn-voll" href="produkt-starterpaket.html">Für 4,90 € freischalten</a>
          <p class="mini" style="margin:12px 0 0;text-align:center">Bereits gekauft?
            <a href="login.html">Anmelden</a></p>
        </div>
      </div>
    </div>
  </section>

  <section class="trenn">
    <div class="karte" style="background:var(--petrol);color:var(--flaeche);padding:44px">
      <span class="eyebrow" style="color:var(--orange-l)">Deine nächste Handlung</span>
      <h2 style="color:var(--flaeche)">Eine Sache, jetzt</h2>
      <p style="color:color-mix(in srgb,var(--flaeche) 82%,transparent);max-width:62ch">
        Such online nach dem Namen deiner Stadt und dem Wort <b>Gewerbeanmeldung</b>. Auf der Seite
        deiner Gemeinde steht, welche Unterlagen dort verlangt werden — und genau diese Liste zählt
        für dich, nicht die aus dem Nachbarort.</p>
    </div>
  </section>

  <section class="trenn">
    <div class="split">
      <div>
        <span class="eyebrow">Der häufigste Rückläufer</span>
        <h2>Die Tätigkeitsbeschreibung</h2>
        <p>Das Feld klingt nach Formsache und entscheidet trotzdem darüber, ob dein Antrag
          durchgeht. Zu vage kommt zurück, zu eng zwingt dich später zur Änderung.</p>
        <ul class="liste">
          <li><b>Zu vage:</b> „Dienstleistungen aller Art“ — sagt niemandem etwas.</li>
          <li><b>Zu eng:</b> „Erstellung von Webseiten“ — und ein halbes Jahr später fotografierst du auch.</li>
          <li><b>Brauchbar:</b> erkennbar konkret, mit etwas Luft für Erweiterungen.</li>
        </ul>
      </div>
      <div class="ill">${S.weiche()}</div>
    </div>
  </section>

  <section class="trenn">
    <div class="split">
      <div class="ill">${S.verteilung()}</div>
      <div>
        <span class="eyebrow">Der Teil, den fast alle unterschätzen</span>
        <h2>Eine Anmeldung, mehrere Empfänger</h2>
        <p>Deine Anmeldung bleibt nicht beim Gewerbeamt. Von dort werden weitere Stellen über dich
          informiert. Deshalb kommt in den nächsten Wochen Post, mit der du nicht gerechnet hast —
          und deshalb ist die Anmeldung kein Endpunkt, sondern ein Startsignal.</p>
        <p class="klein">Im Premiumvideo gehen wir durch, was davon auf dich zukommt und was du
          selbst anstoßen musst.</p>
      </div>
    </div>
  </section>

  <section class="trenn">
    <span class="eyebrow">Bevor du hingehst</span>
    <h2>Die häufigsten Fehler</h2>
    <div class="gitter g2 g2f" style="margin-top:26px">
      <div class="karte hell"><h3>Tätigkeit zu ungenau beschrieben</h3>
        <p class="klein" style="margin:0">Kommt oft zurück und kostet einen zweiten Termin.</p></div>
      <div class="karte hell"><h3>Steuerliche Erfassung liegen gelassen</h3>
        <p class="klein" style="margin:0">Nach der Anmeldung folgt der Fragebogen. Der ist kein Nachspiel.</p></div>
      <div class="karte hell"><h3>Erlaubnis übersehen</h3>
        <p class="klein" style="margin:0">Manche Tätigkeiten brauchen eine Erlaubnis, bevor du starten darfst.</p></div>
      <div class="karte hell"><h3>Auf Post hereingefallen</h3>
        <p class="klein" style="margin:0">Kurz nach der Anmeldung kommen Schreiben, die aussehen wie
          Rechnungen einer Behörde. Sind sie häufig nicht.</p></div>
    </div>
  </section>

  <section class="trenn">
    <div class="hinweis"><strong>Orientierung, keine Beratung.</strong> Diese Seite und das
      zugehörige Material geben allgemeine Information und ersetzen keine Rechts- oder
      Steuerberatung im Einzelfall. Verfahren, Unterlagen und Gebühren unterscheiden sich je nach
      Gemeinde.</div>
    <div class="karte rand" style="margin-top:26px;display:flex;gap:20px;align-items:center;flex-wrap:wrap;justify-content:space-between">
      <div>
        <span class="mini">Nächstes Thema der Reihe</span>
        <h3 style="margin:4px 0 0">Fragebogen zur steuerlichen Erfassung</h3>
      </div>
      <span class="chip grau">In Arbeit</span>
    </div>
  </section>
</div>`;

module.exports = { start, themen, reihe, thema, weltKarte };

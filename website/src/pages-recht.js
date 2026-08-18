const pf = (t) => `<span class="pf">${t}</span>`;

const banner = `<div class="hinweis" style="margin-bottom:30px">
  <strong>Entwurf, noch nicht freigegeben.</strong> Dieser Text ist ein strukturierter Rohentwurf.
  Er ersetzt keine anwaltliche Prüfung und darf so nicht veröffentlicht werden. Alle orange
  markierten Stellen müssen mit echten Angaben gefüllt, alle Aussagen geprüft werden.
</div>`;

const kopfblock = (titel, unter) => `
<div class="wrap schmal">
  <nav class="krume" aria-label="Pfad"><a href="index.html">Start</a> › <span>${titel}</span></nav>
  <section class="eng" style="padding-top:14px">
    <h1>${titel}</h1>
    <p class="lead">${unter}</p>
    ${banner}
    <div class="rechtstext">`;

const fussblock = `</div></section></div>`;

/* ---------------- Impressum ---------------- */
const impressum = kopfblock("Impressum",
  "Anbieterkennzeichnung nach den Vorgaben des Digitale-Dienste-Gesetzes und des Medienstaatsvertrags.") + `
<h2>Anbieter</h2>
<p>MA Lionsgroup Service GmbH<br>
${pf("Straße und Hausnummer")}<br>
${pf("PLZ Ort")}<br>Deutschland</p>

<h2>Vertreten durch</h2>
<p>${pf("Name der Geschäftsführung")}</p>

<h2>Kontakt</h2>
<p>Telefon: ${pf("Telefonnummer")}<br>
E-Mail: ${pf("kontakt@domain.de")}</p>
<p class="klein">Eine Telefonnummer ist nicht zwingend, es muss aber ein zweiter, schneller
Kommunikationsweg neben der E-Mail bestehen.</p>

<h2>Registereintrag</h2>
<p>Registergericht: ${pf("Amtsgericht")}<br>Registernummer: ${pf("HRB …")}</p>

<h2>Umsatzsteuer</h2>
<p>Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br>${pf("DE …")}</p>

<h2>Verantwortlich für den Inhalt</h2>
<p>${pf("Name")}, Anschrift wie oben.</p>
<p class="klein">Nach § 18 Absatz 2 Medienstaatsvertrag ist bei journalistisch-redaktionellen
Angeboten eine verantwortliche Person zu benennen. Ob unsere Inhalte darunter fallen, ist Teil der
anwaltlichen Prüfung.</p>

<h2>Streitbeilegung</h2>
<p>Wir sind ${pf("bereit / nicht bereit")}, an einem Streitbeilegungsverfahren vor einer
Verbraucherschlichtungsstelle teilzunehmen. Zuständig wäre ${pf("Stelle")}.</p>

<h2>Berufsrechtliches</h2>
<p>Wir erbringen keine Rechtsdienstleistungen im Sinne des Rechtsdienstleistungsgesetzes und keine
Hilfeleistung in Steuersachen im Sinne des Steuerberatungsgesetzes. Unsere Inhalte sind allgemeine
Information und keine Beratung im Einzelfall.</p>
` + fussblock;

/* ---------------- Datenschutz ---------------- */
const datenschutz = kopfblock("Datenschutzerklärung",
  "Information über die Verarbeitung personenbezogener Daten nach Artikel 13 und 14 der Datenschutz-Grundverordnung.") + `
<h2>1. Verantwortliche Stelle</h2>
<p>MA Lionsgroup Service GmbH, ${pf("Anschrift")}, ${pf("E-Mail")}.<br>
Datenschutzbeauftragte Person: ${pf("Name oder: nicht bestellt")}.</p>

<h2>2. Welche Daten wir wofür verarbeiten</h2>
<h3>Aufruf der Website</h3>
<p>Beim Aufruf werden technisch notwendige Daten verarbeitet: gekürzte IP-Adresse, Zeitpunkt,
aufgerufene Seite, Browsertyp. Rechtsgrundlage ist unser berechtigtes Interesse am sicheren Betrieb
(Artikel 6 Absatz 1 Buchstabe f DSGVO). Speicherdauer: ${pf("Angabe")}.</p>

<h3>Kauf von Material</h3>
<p>Zur Vertragserfüllung verarbeiten wir E-Mail-Adresse, Kaufdatum, gekauftes Produkt und die für
die Zahlung nötigen Angaben. Rechtsgrundlage ist Artikel 6 Absatz 1 Buchstabe b DSGVO. Aufgrund
handels- und steuerrechtlicher Pflichten bewahren wir Rechnungsdaten ${pf("Dauer")} auf.</p>

<h3>Konto und Anmeldung</h3>
<p>Wir arbeiten ohne Passwort. Zur Anmeldung versenden wir einen einmaligen Link an deine
E-Mail-Adresse. Verarbeitet werden E-Mail-Adresse und Anmeldezeitpunkt.</p>

<h3>Fristen-Erinnerungen</h3>
<p>Wenn du Erinnerungen aktivierst, speichern wir das von dir angegebene Datum und dein Thema.
Rechtsgrundlage ist deine Einwilligung (Artikel 6 Absatz 1 Buchstabe a DSGVO), jederzeit widerrufbar.</p>

<h3>Newsletter</h3>
<p>Anmeldung im Double-Opt-in-Verfahren. Wir speichern E-Mail-Adresse, Anmelde- und
Bestätigungszeitpunkt zum Nachweis der Einwilligung. Abmeldung jederzeit über den Link in jeder
E-Mail.</p>

<h3>Kontaktaufnahme</h3>
<p>Deine Angaben aus dem Formular verarbeiten wir zur Bearbeitung der Anfrage und löschen sie,
sobald der Vorgang abgeschlossen ist und keine Aufbewahrungspflicht entgegensteht.</p>

<h2>3. Empfänger und Auftragsverarbeiter</h2>
<p>Wir setzen Dienstleister ein, mit denen jeweils ein Vertrag zur Auftragsverarbeitung nach
Artikel 28 DSGVO besteht:</p>
<div class="tw"><table>
  <thead><tr><th>Zweck</th><th>Anbieter</th><th>Sitz</th></tr></thead>
  <tbody>
    <tr><td>Hosting der Website</td><td>${pf("Anbieter")}</td><td>${pf("Land")}</td></tr>
    <tr><td>Ausspielung der Videos</td><td>${pf("Anbieter")}</td><td>${pf("Land")}</td></tr>
    <tr><td>Zahlungsabwicklung</td><td>${pf("Anbieter")}</td><td>${pf("Land")}</td></tr>
    <tr><td>Versand von E-Mails</td><td>${pf("Anbieter")}</td><td>${pf("Land")}</td></tr>
    <tr><td>Reichweitenmessung</td><td>${pf("Anbieter")}</td><td>${pf("Land")}</td></tr>
  </tbody>
</table></div>
<p>Findet eine Übermittlung in ein Drittland statt, benennen wir hier die Garantien nach
Artikel 44 ff. DSGVO: ${pf("Angabe")}.</p>

<h2>4. Cookies und Speicherung auf deinem Gerät</h2>
<p>Wir setzen ${pf("Angabe")}. Technisch notwendige Speicherung erfolgt auf Grundlage von § 25
Absatz 2 Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz. Für alles Übrige holen wir vorher
deine Einwilligung ein.</p>

<h2>5. Deine Rechte</h2>
<ul>
  <li>Auskunft über die zu deiner Person gespeicherten Daten (Artikel 15)</li>
  <li>Berichtigung unrichtiger Daten (Artikel 16)</li>
  <li>Löschung (Artikel 17) und Einschränkung der Verarbeitung (Artikel 18)</li>
  <li>Datenübertragbarkeit (Artikel 20)</li>
  <li>Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen (Artikel 21)</li>
  <li>Widerruf erteilter Einwilligungen mit Wirkung für die Zukunft (Artikel 7 Absatz 3)</li>
</ul>
<p>Außerdem steht dir ein Beschwerderecht bei einer Aufsichtsbehörde zu. Zuständig ist
${pf("Aufsichtsbehörde des Sitzlandes")}.</p>

<h2>6. Änderungen</h2>
<p>Wir passen diese Erklärung an, wenn sich unsere Verarbeitung ändert. Stand:
${pf("Datum")}.</p>
` + fussblock;

/* ---------------- AGB ---------------- */
const agb = kopfblock("Allgemeine Geschäftsbedingungen",
  "Für den Verkauf digitaler Inhalte an Verbraucherinnen und Verbraucher.") + `
<h2>§ 1 Geltungsbereich</h2>
<p>Diese Bedingungen gelten für alle Verträge zwischen der MA Lionsgroup Service GmbH und
Kundinnen und Kunden über den Erwerb digitaler Inhalte, insbesondere von Materialbündeln und
Videozugängen.</p>

<h2>§ 2 Vertragsschluss</h2>
<p>Die Darstellung der Produkte ist kein bindendes Angebot. Mit dem Absenden der Bestellung gibst
du ein Angebot ab. Der Vertrag kommt mit unserer Bestätigung oder der Bereitstellung des Inhalts
zustande.</p>

<h2>§ 3 Preise und Zahlung</h2>
<p>Alle Preise sind Endpreise und enthalten die gesetzliche Umsatzsteuer. Die zur Verfügung
stehenden Zahlungsarten werden vor Abschluss der Bestellung angezeigt.</p>

<h2>§ 4 Bereitstellung</h2>
<p>Die Bereitstellung erfolgt unmittelbar nach Zahlungseingang als Download beziehungsweise als
Freischaltung im Kundenbereich.</p>

<h2>§ 5 Nutzungsrechte</h2>
<p>Du erhältst ein einfaches, zeitlich unbefristetes Recht zur Nutzung für eigene Zwecke,
einschließlich beliebiger Ausdrucke für den eigenen Gebrauch. Nicht gestattet sind Weitergabe an
Dritte, öffentliche Zugänglichmachung und der Einsatz in Kursen, Schulungen oder Beratungen. Für
solche Zwecke bieten wir gesonderte Lizenzen an.</p>

<h2>§ 6 Widerrufsrecht</h2>
<p>Verbraucherinnen und Verbrauchern steht ein Widerrufsrecht zu. Einzelheiten und die
Voraussetzungen des Erlöschens bei digitalen Inhalten stehen in der
<a href="widerruf.html">Widerrufsbelehrung</a>.</p>

<h2>§ 7 Aktualisierung digitaler Produkte</h2>
<p>Für digitale Produkte bestehen gesetzliche Aktualisierungspflichten. Wir stellen Aktualisierungen
eines gekauften Materials für den Zeitraum bereit, den die Kundschaft erwarten darf, mindestens
jedoch ${pf("Zeitraum")}. Der konkrete Umfang ist Teil der anwaltlichen Prüfung.</p>

<h2>§ 8 Mängel</h2>
<p>Es gelten die gesetzlichen Regelungen zur Vertragsmäßigkeit digitaler Produkte.</p>

<h2>§ 9 Inhaltliche Reichweite unserer Leistung</h2>
<p>Unsere Inhalte vermitteln allgemeine Information. Sie stellen keine Rechtsdienstleistung und
keine Hilfeleistung in Steuersachen dar und ersetzen keine Beratung im Einzelfall. Verfahren,
Unterlagen, Gebühren und Fristen können sich regional unterscheiden und ändern.</p>

<h2>§ 10 Haftung</h2>
<p>${pf("Haftungsregelung — muss anwaltlich formuliert werden. Pauschale Freizeichnungen sind unwirksam.")}</p>

<h2>§ 11 Streitbeilegung</h2>
<p>Angaben zur Teilnahme an einem Verbraucherschlichtungsverfahren stehen im
<a href="impressum.html">Impressum</a>.</p>

<h2>§ 12 Schlussbestimmungen</h2>
<p>Es gilt deutsches Recht. Zwingende Verbraucherschutzvorschriften des Aufenthaltsstaates bleiben
unberührt. Stand: ${pf("Datum")}.</p>
` + fussblock;

/* ---------------- Widerruf ---------------- */
const widerruf = kopfblock("Widerrufsbelehrung",
  "Für Verbraucherinnen und Verbraucher beim Kauf digitaler Inhalte.") + `
<h2>Widerrufsrecht</h2>
<p>Du hast das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen.
Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsschlusses.</p>
<p>Um dein Widerrufsrecht auszuüben, musst du uns mittels einer eindeutigen Erklärung über deinen
Entschluss informieren:</p>
<p>MA Lionsgroup Service GmbH, ${pf("Anschrift")}, ${pf("E-Mail")}.</p>
<p>Zur Wahrung der Frist reicht es aus, dass du die Mitteilung vor Ablauf der Frist absendest.</p>

<h2>Folgen des Widerrufs</h2>
<p>Wenn du diesen Vertrag widerrufst, erstatten wir alle Zahlungen unverzüglich und spätestens
binnen vierzehn Tagen ab Eingang deiner Mitteilung zurück. Für die Rückzahlung verwenden wir
dasselbe Zahlungsmittel wie bei der ursprünglichen Zahlung, sofern nichts anderes vereinbart wurde;
Entgelte entstehen dir dadurch nicht.</p>

<h2>Vorzeitiges Erlöschen bei digitalen Inhalten</h2>
<div class="merk"><strong>Das ist der entscheidende Punkt.</strong> Bei digitalen Inhalten, die
nicht auf einem körperlichen Datenträger geliefert werden, erlischt das Widerrufsrecht vorzeitig,
wenn wir mit der Ausführung begonnen haben, nachdem du
<ul style="margin:10px 0 0">
  <li>ausdrücklich zugestimmt hast, dass wir vor Ablauf der Widerrufsfrist beginnen, und</li>
  <li>bestätigt hast, dass du dadurch dein Widerrufsrecht verlierst.</li>
</ul>
Beides fragen wir vor dem Kauf ab und bestätigen es dir anschließend.</div>

<h2>Muster-Widerrufsformular</h2>
<p class="klein">Wenn du den Vertrag widerrufen willst, kannst du dieses Formular ausfüllen und
zurücksenden. Verpflichtend ist das nicht.</p>
<div class="karte rand">
  <p style="margin:0 0 10px">An: MA Lionsgroup Service GmbH, ${pf("Anschrift")}, ${pf("E-Mail")}</p>
  <p style="margin:0 0 10px">Hiermit widerrufe(n) ich/wir den von mir/uns abgeschlossenen Vertrag
    über den Kauf der folgenden Waren beziehungsweise die Erbringung der folgenden Dienstleistung:</p>
  <p style="margin:0 0 10px">Bestellt am / erhalten am: ______________</p>
  <p style="margin:0 0 10px">Name und Anschrift: ______________</p>
  <p style="margin:0">Datum und Unterschrift (nur bei Mitteilung auf Papier): ______________</p>
</div>
<p class="klein" style="margin-top:20px">Wortlaut und Aufbau folgen dem gesetzlichen Muster.
Die endgültige Fassung gehört vor der Veröffentlichung in die anwaltliche Prüfung — Fehler in der
Belehrung verlängern die Widerrufsfrist erheblich.</p>
` + fussblock;

/* ---------------- Barrierefreiheit ---------------- */
const barrierefreiheit = kopfblock("Erklärung zur Barrierefreiheit",
  "Wie zugänglich dieses Angebot ist, und was wir noch vorhaben.") + `
<h2>Geltungsbereich</h2>
<p>Diese Erklärung gilt für die Website unter ${pf("Domain")} sowie für die dort angebotenen
digitalen Materialien und Videos.</p>

<h2>Stand der Vereinbarkeit</h2>
<p>Wir streben die Anforderungen des Barrierefreiheitsstärkungsgesetzes und der Stufe AA der
Web Content Accessibility Guidelines an. Der aktuelle Stand ist: ${pf("teilweise vereinbar / vereinbar")}.</p>

<h2>Was bereits umgesetzt ist</h2>
<ul>
  <li>Vollständige Bedienbarkeit mit der Tastatur, sichtbare Fokusmarkierung</li>
  <li>Sprungmarke zum Inhalt am Seitenanfang</li>
  <li>Semantische Überschriftenstruktur und beschriftete Formularfelder</li>
  <li>Helle und dunkle Darstellung mit ausreichendem Kontrast</li>
  <li>Berücksichtigung der Systemeinstellung für reduzierte Bewegung</li>
  <li>Untertitel für alle Videos</li>
</ul>

<h2>Nicht barrierefreie Inhalte</h2>
<p>${pf("Auflistung der bekannten Einschränkungen, etwa PDF-Materialien ohne Tags")}</p>

<h2>Rückmeldung</h2>
<p>Wenn dir eine Barriere auffällt, schreib uns: ${pf("E-Mail")}. Wir antworten innerhalb von
${pf("Frist")}.</p>

<h2>Durchsetzungsverfahren</h2>
<p>Hilft unsere Antwort nicht weiter, kannst du dich an die zuständige Marktüberwachungsstelle
wenden: ${pf("Stelle und Kontakt")}.</p>

<p class="klein">Erstellt am ${pf("Datum")} auf Grundlage einer ${pf("Selbstbewertung / externen Prüfung")}.</p>
` + fussblock;

/* ---------------- Kündigung ---------------- */
const kuendigung = kopfblock("Vertrag kündigen",
  "Genauso einfach wie der Abschluss. Ohne Anruf, ohne Begründung.") + `
<div class="merk" style="margin-bottom:26px"><strong>Für Einzelkäufe brauchst du das nicht.</strong>
Gekauftes Material läuft nicht ab und verlängert sich nicht. Diese Seite betrifft nur ein
laufendes Abo.</div>

<h2>Kündigung erklären</h2>
<div class="karte hell">
  <form data-attrappe>
    <div class="feld"><label for="kn">Vor- und Nachname</label><input id="kn" autocomplete="name"></div>
    <div class="feld"><label for="km">E-Mail-Adresse des Vertrags</label><input id="km" type="email" required autocomplete="email"></div>
    <div class="feld">
      <label for="kart">Art der Kündigung</label>
      <select id="kart"><option>Ordentliche Kündigung zum nächstmöglichen Zeitpunkt</option>
        <option>Außerordentliche Kündigung</option></select>
    </div>
    <div class="feld"><label for="kgr">Grund (freiwillig)</label><textarea id="kgr" rows="3"></textarea>
      <span class="hilf">Musst du nicht ausfüllen. Hilft uns aber, besser zu werden.</span></div>
    <button class="btn btn-p btn-voll" type="submit">Vertrag jetzt kündigen</button>
    <div class="meldung" data-meldung hidden tabindex="-1"><strong>Prototyp.</strong>
      Später erhältst du hier sofort eine Bestätigung im Browser und zusätzlich per E-Mail.</div>
  </form>
</div>

<h2>Was danach passiert</h2>
<ul>
  <li>Du bekommst unmittelbar eine Bestätigung angezeigt und zusätzlich per E-Mail.</li>
  <li>Die Bestätigung nennt Art der Kündigung und den Zeitpunkt, zu dem der Vertrag endet.</li>
  <li>Bis dahin bleibt dein Zugang bestehen.</li>
  <li>Bereits gekaufte Einzelmaterialien behältst du dauerhaft.</li>
</ul>

<p class="klein">Diese Seite setzt die Vorgabe um, dass eine Kündigung im Netz genauso leicht
möglich sein muss wie der Abschluss. Der Weg dorthin darf höchstens so lang sein wie der Weg zum
Kaufen — deshalb steht die Kündigung auch in der Fußzeile jeder Seite.</p>
` + fussblock;

module.exports = { impressum, datenschutz, agb, widerruf, barrierefreiheit, kuendigung };

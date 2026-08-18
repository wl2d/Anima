const WELTEN = [
  ["reihe-gruenden.html", "Gründen und Selbstständigkeit",
   "Gewerbe, Rechtsform, erste Rechnung, erstes Jahr", "10 Themen", true],
  [null, "Geld und Steuern",
   "Steuererklärung, Buchhaltung, Rücklagen, Altersvorsorge", "8 Themen geplant", false],
  [null, "Wohnen und Verträge",
   "Miete, Nebenkosten, Kündigung, Kleingedrucktes", "8 Themen geplant", false],
  [null, "Gesundheit und Versicherung",
   "Kasse, Krankengeld, Reha, Pflegegrad", "7 Themen geplant", false],
  [null, "Digitales und Sicherheit",
   "Datenschutz, Betrugsmaschen, Konten, digitale Identität", "6 Themen geplant", false],
  [null, "Vorsorge und Erbe",
   "Vollmacht, Patientenverfügung, Testament, Todesfall", "6 Themen geplant", false],
];

const REIHE_GRUENDEN = [
  ["Brauche ich das überhaupt?", "Gewerbe oder freier Beruf — die Weiche ganz am Anfang.", "thema-gewerbe-anmelden.html"],
  ["Wer bin ich auf dem Papier", "Rechtsform wählen: Haftung als Leitfrage, nicht Prestige.", null],
  ["Der Gang zum Amt", "Die Anmeldung selbst: Unterlagen, Gebühr, wer sonst davon erfährt.", "thema-gewerbe-anmelden.html"],
  ["Der Brief, der wirklich zählt", "Fragebogen zur steuerlichen Erfassung und die teuerste Zahl darin.", null],
  ["Kleinunternehmer — Segen oder Falle", "Wann sich der Verzicht lohnt und wann nicht.", null],
  ["Die Post, mit der niemand rechnet", "Kammern, Beiträge — und die Schreiben, die keine Rechnungen sind.", null],
  ["Krank sein können", "Kranken- und Sozialversicherung für Selbstständige.", null],
  ["Belege sind Geld", "Was wirklich absetzbar ist und wie man Belege ab Tag 1 ordnet.", null],
  ["Die erste Rechnung", "Pflichtangaben, E-Rechnung, was passiert wenn etwas fehlt.", null],
  ["Das böse zweite Jahr", "Vorauszahlungen, Nachzahlung, Rücklagenquote.", null],
];

const KAPITEL = [
  [1, "Brauchst du überhaupt ein Gewerbe?", "0:27"],
  [2, "Haupt- oder Nebengewerbe?", "1:13"],
  [3, "Das zuständige Gewerbeamt finden", "1:48"],
  [4, "Die Tätigkeit richtig beschreiben", "2:22"],
  [5, "Die Anmeldung durchführen", "3:03"],
  [6, "Was danach passiert", "3:57"],
  [7, "Die sieben häufigsten Fehler", "4:54"],
];

const BLAETTER = [
  ["Checkliste Gewerbeanmeldung", "Vier Abschnitte zum Abhaken, von „vorher klären“ bis „direkt danach“."],
  ["Formulierungshilfe Tätigkeit", "Zu vage, zu eng, brauchbar — mit Platz für deine eigene Fassung."],
  ["Unterlagen-Übersicht", "Eine Seite, die du zum Termin mitnimmst."],
  ["Was danach kommt", "Fristen- und Aufgabenkalender für die ersten zwölf Monate."],
  ["Selbstcheck", "Fünf Fragen, Auflösung auf der Rückseite."],
  ["Angebot oder Rechnung?", "Woran du die Schreiben erkennst, die kurz nach der Anmeldung kommen."],
];

const MATERIAL = [
  ["produkt-starterpaket.html", "Gründer-Starterpaket", "Sechs Blätter zur Gewerbeanmeldung, inklusive Fristenkalender und Selbstcheck.", "4,90 €", "verfügbar"],
  [null, "ELSTER-Ausfüllhilfe", "Fragebogen zur steuerlichen Erfassung, Feld für Feld erklärt.", "4,90 €", "in Arbeit"],
  [null, "Rechnungsvorlage", "Mit allen Pflichtangaben und einem Prüfblatt für ausgehende Rechnungen.", "4,90 €", "in Arbeit"],
  [null, "Nebenkosten-Prüfschema", "Abrechnung Position für Position prüfen, mit Musterwiderspruch.", "4,90 €", "geplant"],
];

const FRAGEN = [
  ["Ist das eine Rechtsberatung?", "Nein. Wir geben allgemeine Information und Orientierung. Beratung im Einzelfall dürfen wir nicht leisten und wollen es auch nicht — dafür verweisen wir an Steuerberatung oder Anwaltschaft."],
  ["Brauche ich ein Abo?", "Nein. Der Normalfall ist der Einzelkauf: Du zahlst einmal 4,90 € für ein Material und behältst es. Ein Abo gibt es zusätzlich für Leute, die mehrere Themen brauchen."],
  ["Wie aktuell sind die Inhalte?", "Jedes Thema trägt ein sichtbares Stand-Datum, den Namen der prüfenden Fachperson und ein Datum für die nächste Prüfung. Ändert sich die Rechtslage, ändern wir das Thema — statt es stehen zu lassen."],
  ["Warum sind die Kurzvideos kostenlos?", "Weil ein abgeschnittener Teaser niemandem hilft und Vertrauen kostet. Die Kurzvideos beantworten die Grundfrage vollständig. Bezahlt wird das, was man am Schreibtisch braucht."],
  ["Kann ich das Material weitergeben?", "Für den eigenen Gebrauch darfst du beliebig ausdrucken. Die Weitergabe an Dritte oder die Nutzung in Kursen und Beratungen braucht eine Lizenz — dafür gibt es ein eigenes Angebot."],
  ["Gibt es Werbung?", "Nein. Wir erklären unter anderem, wie man unseriöse Angebote erkennt — Bannerwerbung daneben wäre absurd. Empfehlungen von Partnern kennzeichnen wir und legen die Kriterien offen."],
];

module.exports = { WELTEN, REIHE_GRUENDEN, KAPITEL, BLAETTER, MATERIAL, FRAGEN };

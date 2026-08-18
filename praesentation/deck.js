const pptxgen = require("pptxgenjs");
const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";           // 13.3 x 7.5
pres.author = "MA Lionsgroup Service GmbH";
pres.title = "Kuno — Konzeptstand";

// ---- Palette: Kunos eigene Farben ----
const PETROL = "2E5A54", PETROL_D = "1E3835", ORANGE = "C25508";
const CREAM = "F5F2EC", WHITE = "FFFFFF", INK = "1F2422";
const MUTED = "6E756F", CARD = "EAE5DA", ONDARK = "A9C2BC";
const HEAD = "Cambria", BODY = "Calibri";

const W = 13.3, M = 0.7, CW = W - 2 * M;   // Satzspiegel

// ---------- Bausteine ----------
function dark(bg) {
  const s = pres.addSlide();
  s.background = { color: bg || PETROL };
  return s;
}
function light() {
  const s = pres.addSlide();
  s.background = { color: CREAM };
  return s;
}
function title(s, txt, onDark) {
  s.addText(txt, {
    x: M, y: 0.42, w: CW, h: 1.3, margin: 0,
    fontFace: HEAD, fontSize: 34, bold: true,
    color: onDark ? WHITE : INK, valign: "middle",
  });
}
function kicker(s, txt, onDark) {
  s.addText(txt, {
    x: M, y: 0.16, w: CW, h: 0.3, margin: 0,
    fontFace: BODY, fontSize: 11.5, bold: true, charSpacing: 2,
    color: onDark ? ORANGE : ORANGE,
  });
}
function lead(s, txt, y, onDark) {
  s.addText(txt, {
    x: M, y: y, w: CW, h: 0.62, margin: 0,
    fontFace: BODY, fontSize: 15.5, color: onDark ? ONDARK : MUTED,
    lineSpacing: 21,
  });
}
// Motiv: oranger Punkt — „Orange markiert das, worauf es ankommt"
function dot(s, x, y, n, d) {
  const size = d || 0.42;
  s.addShape(pres.ShapeType.ellipse, {
    x: x, y: y, w: size, h: size, fill: { color: ORANGE },
  });
  if (n !== null && n !== undefined) {
    s.addText(String(n), {
      x: x, y: y, w: size, h: size, margin: 0,
      fontFace: BODY, fontSize: 13, bold: true, color: WHITE,
      align: "center", valign: "middle",
    });
  }
}
function card(s, x, y, w, h, fill) {
  s.addShape(pres.ShapeType.roundRect, {
    x: x, y: y, w: w, h: h, rectRadius: 0.06,
    fill: { color: fill || CARD },
  });
}
function foot(s, txt, onDark) {
  s.addText(txt, {
    x: M, y: 6.85, w: CW, h: 0.32, margin: 0,
    fontFace: BODY, fontSize: 10.5, italic: true,
    color: onDark ? ONDARK : MUTED,
  });
}

const fsx = require("fs");
const SHOT = "/tmp/claude-0/-home-user-Anima/98239e0b-625d-5371-b101-8232217c7b32/scratchpad/";
function bild(name) {
  return "image/png;base64," + fsx.readFileSync(SHOT + "deck-" + name + ".png").toString("base64");
}
// Bildschirmfoto mit feiner Kante, damit die helle Seite nicht in den Folienrand ausblutet
function schirm(s, name, x, y, w) {
  const h = w * (880 / 1400);
  s.addShape(pres.ShapeType.rect, { x: x - 0.03, y: y - 0.03, w: w + 0.06, h: h + 0.06,
    fill: { color: "D8D2C6" } });
  s.addImage({ data: bild(name), x, y, w, h });
  return h;
}

// ============ 1 · Titel ============
{
  const s = dark(PETROL_D);
  s.addText("Kuno", {
    x: M, y: 2.0, w: CW, h: 1.5, margin: 0,
    fontFace: HEAD, fontSize: 88, bold: true, color: WHITE,
  });
  s.addText("Erklärvideos für Erwachsene, die durch den deutschen Alltag müssen.", {
    x: M, y: 3.5, w: 8.6, h: 0.85, margin: 0,
    fontFace: BODY, fontSize: 21, color: ONDARK, lineSpacing: 30,
  });
  dot(s, M, 4.65, null, 0.3);
  s.addText("Konzeptstand für die Gesellschafter  ·  August 2026  ·  MA Lionsgroup Service GmbH", {
    x: M + 0.48, y: 4.6, w: 10, h: 0.4, margin: 0,
    fontFace: BODY, fontSize: 13, color: ONDARK, valign: "middle",
  });
  s.addNotes("Kurz einordnen: Das hier ist der zusammengeführte Stand aus dem Ideenblatt und dem Erwachsenen-Konzept. Entscheidungsbedarf steht auf der letzten Folie.");
}

// ============ 2 · Die Idee ============
{
  const s = light();
  kicker(s, "DIE IDEE");
  title(s, "Der Kanal bringt die Aufmerksamkeit,\ndas Material bringt den Umsatz.");
  const steps = [
    ["Aufmerksamkeit", "Kurzvideos auf TikTok, Instagram und Shorts. Kostenlos, vollständig, ohne Abo-Aufforderung."],
    ["Vertrauen", "Echte Hilfe statt Empörung. Geprüft, mit Stand-Datum, ohne erhobenen Zeigefinger."],
    ["Kauf", "Das Material, das man am Schreibtisch braucht. 4,90 € pro Thema."],
  ];
  steps.forEach((t, i) => {
    const x = M + i * (CW / 3);
    const w = CW / 3 - 0.4;
    card(s, x, 2.55, w, 2.5);
    dot(s, x + 0.35, 2.85, i + 1);
    s.addText(t[0], {
      x: x + 0.35, y: 3.45, w: w - 0.7, h: 0.4, margin: 0,
      fontFace: HEAD, fontSize: 21, bold: true, color: PETROL,
    });
    s.addText(t[1], {
      x: x + 0.35, y: 3.92, w: w - 0.7, h: 1.0, margin: 0,
      fontFace: BODY, fontSize: 13, color: INK, lineSpacing: 18,
    });
    if (i < 2) {
      s.addText("→", {
        x: x + w + 0.02, y: 3.5, w: 0.36, h: 0.4, margin: 0,
        fontFace: BODY, fontSize: 22, color: ORANGE, align: "center",
      });
    }
  });
  s.addText("Der Unterschied zu YouTube ist nicht die Videoqualität. Es sind Vollständigkeit, Aktualität und Ausführungshilfe — ein Pfad statt einer Playlist.", {
    x: M, y: 5.45, w: CW, h: 0.7, margin: 0,
    fontFace: HEAD, fontSize: 17, italic: true, color: PETROL, lineSpacing: 25,
  });
  s.addNotes("Kernsatz für die Diskussion: Wir verkaufen nicht Videos gegen Geld, sondern Material. Die Videos bringen die Leute dorthin.");
}

// ============ 3 · Die Lücke ============
{
  const s = light();
  kicker(s, "DIE LÜCKE");
  title(s, "Was es gibt — und was fehlt");
  const cols = [
    ["Was es schon gibt", MUTED, [
      "Kostenlose Erklärvideos in Massen",
      "Meist ein Aspekt, selten der ganze Weg",
      "Veraltete Videos ranken jahrelang weiter",
      "Am Ende weiß man mehr, aber tut nichts",
      "Empörung über Behörden bringt Reichweite",
    ]],
    ["Was fehlt", PETROL, [
      "Der vollständige Weg in richtiger Reihenfolge",
      "Sichtbares Stand-Datum und Wiedervorlage",
      "Werkzeug statt Wissen: Checkliste, Vorlage, Frist",
      "Genau eine konkrete nächste Handlung",
      "Erklären, wie es funktioniert — nicht aufregen",
    ]],
  ];
  cols.forEach((c, i) => {
    const x = M + i * (CW / 2 + 0.2);
    const w = CW / 2 - 0.2;
    if (i === 1) card(s, x - 0.28, 2.3, w + 0.43, 3.55);
    s.addText(c[0], {
      x: x, y: 2.5, w: w, h: 0.4, margin: 0,
      fontFace: HEAD, fontSize: 20, bold: true, color: c[1],
    });
    c[2].forEach((t, j) => {
      s.addShape(pres.ShapeType.ellipse, {
        x: x + 0.03, y: 3.14 + j * 0.55, w: 0.13, h: 0.13,
        fill: { color: i === 1 ? ORANGE : "C9C4B8" },
      });
      s.addText(t, {
        x: x + 0.32, y: 3.0 + j * 0.55, w: w - 0.4, h: 0.42, margin: 0,
        fontFace: BODY, fontSize: 13.5, color: i === 1 ? INK : MUTED, valign: "middle",
      });
    });
  });
  s.addNotes("Wichtig: Wir positionieren uns nicht gegen kostenlose Videos, sondern gegen unvollständige und veraltete.");
}

// ============ 4 · Vier Bausteine ============
{
  const s = light();
  kicker(s, "DIE STRUKTUR");
  title(s, "Vier Bausteine, ein Versprechen");
  const b = [
    ["1", "Lern- und Alltags-Printables", "Download-Materialien ab 4,90 €. Linie A Schule, Linie B Alltag.", "Die Umsatzbasis"],
    ["2", "Life-Skills: Alltag erklärt", "Was die Schule nicht vermittelt. Wohnung, Versicherung, Steuern, Bewerbung.", "Der starke Kanal"],
    ["3", "Schulthemen einfach erklärt", "Einzelne Themen für Klasse 5 bis 10. Direkter Zubringer zu Linie A.", "Der Funnel"],
    ["4", "Wissensserie mit Kuno", "Erzählte Erklärstrecken für Erwachsene. Pilot 01 gehört hierher.", "Die Ausbaustufe"],
  ];
  b.forEach((t, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = M + col * (CW / 2 + 0.15), y = 2.4 + row * 2.15;
    const w = CW / 2 - 0.15;
    card(s, x, y, w, 1.85, i === 3 ? "DDE6E3" : CARD);
    dot(s, x + 0.32, y + 0.3, t[0]);
    s.addText(t[3].toUpperCase(), {
      x: x + 0.9, y: y + 0.3, w: w - 1.2, h: 0.28, margin: 0,
      fontFace: BODY, fontSize: 10, bold: true, charSpacing: 1.5, color: ORANGE, valign: "middle",
    });
    s.addText(t[1], {
      x: x + 0.32, y: y + 0.82, w: w - 0.64, h: 0.38, margin: 0,
      fontFace: HEAD, fontSize: 18, bold: true, color: PETROL,
    });
    s.addText(t[2], {
      x: x + 0.32, y: y + 1.22, w: w - 0.64, h: 0.5, margin: 0,
      fontFace: BODY, fontSize: 12.5, color: INK, lineSpacing: 16,
    });
  });
  foot(s, "Baustein 3 läuft bewusst ohne Kuno — ein 13-Jähriger braucht keinen 45-Jährigen im Amt.");
  s.addNotes("Die vier Bausteine kommen aus dem Ideenblatt. Neu ist nur, wo Kuno darin steht.");
}

// ============ 5 · Reihenfolge ============
{
  const s = light();
  kicker(s, "DIE REIHENFOLGE");
  title(s, "Das Material trägt, bevor die Animation beweist");
  const rows = [
    ["Printable", "400–900 €", "≈ 150–270 Verkäufe", "sofort"],
    ["Video-Staffel", "12.000–18.000 €", "≈ 3.000–4.500 Abo-Monate", "Monate"],
  ];
  const colX = [M + 0.35, M + 3.3, M + 6.1, M + 9.4];
  const heads = ["", "Erstellung", "Break-even", "Erlös ab"];
  heads.forEach((h, i) => {
    if (!h) return;
    s.addText(h.toUpperCase(), {
      x: colX[i], y: 2.5, w: i === 3 ? 2.2 : 2.7, h: 0.3, margin: 0,
      fontFace: BODY, fontSize: 10, bold: true, charSpacing: 1.5, color: MUTED,
    });
  });
  rows.forEach((r, i) => {
    const y = 2.95 + i * 1.25;
    card(s, M, y, CW, 1.05, i === 0 ? "DDE6E3" : CARD);
    s.addText(r[0], {
      x: colX[0], y: y + 0.28, w: 2.9, h: 0.5, margin: 0,
      fontFace: HEAD, fontSize: 20, bold: true, color: i === 0 ? PETROL : INK, valign: "middle",
    });
    for (let k = 1; k < 4; k++) {
      s.addText(r[k], {
        x: colX[k], y: y + 0.28, w: k === 3 ? 2.2 : 2.9, h: 0.5, margin: 0,
        fontFace: BODY, fontSize: 15, bold: k === 3, color: k === 3 && i === 0 ? ORANGE : INK, valign: "middle",
      });
    }
  });
  s.addText("Printables amortisieren in Hunderten. Videos in Tausenden.", {
    x: M, y: 5.6, w: CW, h: 0.5, margin: 0,
    fontFace: HEAD, fontSize: 22, bold: true, italic: true, color: PETROL,
  });
  foot(s, "Dieselbe Fachprüfung gibt Printable und Video frei — ein Prüfvorgang, zwei Produkte, das schnellere zuerst.");
  s.addNotes("Das ist die wichtigste Korrektur gegenüber beiden Ausgangspapieren: Das Printable kommt zuerst, obwohl das Video die Marke trägt.");
}

// ============ 6 · Kuno ============
{
  const s = light();
  kicker(s, "DIE FIGUR");
  title(s, "Es gibt genau eine Figur");
  card(s, M, 2.4, 5.0, 3.9, CARD);
  s.addText("Model Sheet\nhier einsetzen", {
    x: M + 0.4, y: 3.9, w: 4.2, h: 0.9, margin: 0,
    fontFace: BODY, fontSize: 14, italic: true, color: MUTED, align: "center",
  });
  const facts = [
    ["Alter", "etwa 45"],
    ["Merkmale", "dunkles Haar mit silberner Strähne, runde orangefarbene Brille, petrolfarbenes Overshirt"],
    ["Haltung", "freundlich, kompetent, trocken-humorvoll — nie belehrend, nie zynisch"],
    ["Spielweise", "ruhige Bewegungen, eine Geste pro Aussage, direkte Ansprache"],
  ];
  facts.forEach((f, i) => {
    const y = 2.5 + i * 0.98;
    s.addText(f[0].toUpperCase(), {
      x: 6.15, y: y, w: 5.9, h: 0.26, margin: 0,
      fontFace: BODY, fontSize: 10, bold: true, charSpacing: 1.5, color: ORANGE,
    });
    s.addText(f[1], {
      x: 6.15, y: y + 0.28, w: 6.4, h: 0.62, margin: 0,
      fontFace: BODY, fontSize: 14, color: INK, lineSpacing: 19,
    });
  });
  foot(s, "Alles andere ist Objekt oder Licht. Beispielpersonen werden gesprochen und als Gegenstände gezeigt, nie als Figuren gerendert.");
  s.addNotes("Model Sheet aus dem Konzeptstand einsetzen. Die Figur bleibt unverändert — nur der Name hat sich geändert.");
}

// ============ 7 · Warum nur eine ============
{
  const s = dark();
  kicker(s, "EINE ENTSCHEIDUNG MIT FOLGEN", true);
  title(s, "Warum nur eine Figur", true);
  const items = [
    ["Wiedererkennung", "Ein Format mit Gesicht wird abonniert. Ein Format ohne Gesicht wird gescrollt."],
    ["Konsistenz kostet", "Jede weitere Figur muss über hunderte Shots identisch aussehen. Bei einer Nebenfigur kostet Inkonsistenz mehr, als sie einbringt."],
    ["Objekte statt Personen", "Der orangefarbene Rahmen ersetzt die Sachbearbeiterin. Der Umschlag ersetzt den Boten. Der Zeitstrahl ersetzt die Frist."],
  ];
  items.forEach((t, i) => {
    const x = M + i * (CW / 3);
    const w = CW / 3 - 0.45;
    dot(s, x, 2.5, i + 1);
    s.addText(t[0], {
      x: x, y: 3.12, w: w, h: 0.42, margin: 0,
      fontFace: HEAD, fontSize: 22, bold: true, color: WHITE,
    });
    s.addText(t[1], {
      x: x, y: 3.62, w: w, h: 1.6, margin: 0,
      fontFace: BODY, fontSize: 14, color: ONDARK, lineSpacing: 20,
    });
  });
  s.addText("Nur Kuno ist eine Figur.", {
    x: M, y: 5.5, w: CW, h: 0.6, margin: 0,
    fontFace: HEAD, fontSize: 30, bold: true, color: ORANGE,
  });
  s.addNotes("Das ist eine Produktionsregel, keine Geschmacksfrage. Sie hält die Bildkosten planbar.");
}

// ============ 8 · Bildwelt ============
{
  const s = light();
  kicker(s, "DIE BILDWELT");
  title(s, "Hell und aufgeräumt — keine Kulisse");
  lead(s, "Kuno steht frei auf warmem Off-White. Objekte fliegen ein, erklären ihre Sache und verschwinden wieder. Höchstens drei Dinge gleichzeitig im Bild.", 1.62);
  const objs = [
    ["Der freie Raum", "Direkte Ansprache"],
    ["Schwebende Objekte", "Unterlagen, Aufzählungen"],
    ["Die Weiche", "Entscheidungen"],
    ["Das Tablet", "Suchwege, Formulare"],
    ["Der Zeitstrahl", "Abläufe und Fristen"],
    ["Die Verteilung", "Ein Vorgang, viele Empfänger"],
  ];
  objs.forEach((o, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = M + col * (CW / 3), y = 2.75 + row * 1.35;
    const w = CW / 3 - 0.4;
    dot(s, x, y, null, 0.22);
    s.addText(o[0], {
      x: x + 0.36, y: y - 0.09, w: w - 0.36, h: 0.36, margin: 0,
      fontFace: HEAD, fontSize: 16.5, bold: true, color: PETROL, valign: "middle",
    });
    s.addText(o[1], {
      x: x + 0.36, y: y + 0.3, w: w - 0.36, h: 0.34, margin: 0,
      fontFace: BODY, fontSize: 12.5, color: MUTED,
    });
  });
  const sw = [["F5F2EC", "Grund"], ["2E5A54", "Petrol"], ["C25508", "Orange"], ["D8DAD6", "Neutral"]];
  sw.forEach((c, i) => {
    const x = M + i * 1.5;
    s.addShape(pres.ShapeType.roundRect, {
      x: x, y: 5.65, w: 0.55, h: 0.55, rectRadius: 0.08,
      fill: { color: c[0] }, line: { color: "CFC9BC", width: 0.75 },
    });
    s.addText(c[1], {
      x: x + 0.68, y: 5.65, w: 0.85, h: 0.55, margin: 0,
      fontFace: BODY, fontSize: 11.5, color: MUTED, valign: "middle",
    });
  });
  s.addText("Nur Petrol und Orange sind Farbe.\nOrange markiert das, worauf es ankommt — sonst nichts.", {
    x: 7.0, y: 5.6, w: 5.6, h: 0.7, margin: 0,
    fontFace: BODY, fontSize: 13, color: INK, lineSpacing: 18,
  });
  s.addNotes("Ausdrücklich nicht: Amtsflure, Aktenschränke, Stempel, Maschinen, düstere Stimmung. Steht als Negativ-Prompt in jedem Szenenauftrag.");
}

// ============ 9 · Name ============
{
  const s = light();
  kicker(s, "OFFENER PUNKT");
  title(s, "Aus Klaro wird Kuno");
  const gone = [
    "KLARO GmbH, Bayreuth",
    "klaro media GmbH, Agentur",
    "Klaro!, Consent-Tool",
    "KLARO Pausenspaß, Kinder- und Bildungsumfeld",
  ];
  s.addText("Klaro ist mehrfach belegt", {
    x: M, y: 2.35, w: 5.6, h: 0.4, margin: 0,
    fontFace: HEAD, fontSize: 19, bold: true, color: MUTED,
  });
  gone.forEach((g, i) => {
    s.addText(g, {
      x: M + 0.3, y: 2.9 + i * 0.46, w: 5.4, h: 0.4, margin: 0,
      fontFace: BODY, fontSize: 13.5, color: MUTED, valign: "middle",
    });
  });
  s.addText("Auch das Wortfeld ist zu: kapiert.de gehört Westermann und bedient exakt Klasse 5 bis 10.", {
    x: M, y: 4.85, w: 5.6, h: 0.7, margin: 0,
    fontFace: BODY, fontSize: 13, italic: true, color: MUTED, lineSpacing: 18,
  });
  card(s, 6.9, 2.3, 5.7, 3.3, "DDE6E3");
  s.addText("Kuno", {
    x: 7.25, y: 2.55, w: 5.0, h: 0.85, margin: 0,
    fontFace: HEAD, fontSize: 44, bold: true, color: PETROL,
  });
  s.addText("Ein Vorname statt eines Bedeutungsworts. Im Screen für Bildung und Erklärvideos ohne Treffer. Zwei Silben, behält den warmen Klang — die Figur bleibt unverändert.", {
    x: 7.25, y: 3.5, w: 5.0, h: 1.1, margin: 0,
    fontFace: BODY, fontSize: 14, color: INK, lineSpacing: 20,
  });
  dot(s, 7.25, 4.75, null, 0.22);
  s.addText("Marke gleichzeitig für Kanal, Shop und Printables", {
    x: 7.61, y: 4.66, w: 4.7, h: 0.4, margin: 0,
    fontFace: BODY, fontSize: 13, bold: true, color: PETROL, valign: "middle",
  });
  s.addText("Achtung: Das ist ein Web-Screen, keine Markenrecherche. DPMA und EUIPO in den Nizza-Klassen 9, 16 und 41 plus anwaltliche Bewertung stehen aus — und gehören erledigt, bevor Geld in Logo, Domains oder Shop fließt.", {
    x: M, y: 5.95, w: CW, h: 0.75, margin: 0,
    fontFace: BODY, fontSize: 13, bold: true, color: ORANGE, lineSpacing: 19,
  });
  s.addNotes("Hier Entscheidung einholen: Wer beauftragt die Markenrecherche, und bis wann? Ohne sie kein Logo und keine Domain.");
}

// ============ 10 · Free vs. Paywall ============
{
  const s = light();
  kicker(s, "DIE TRENNLINIE");
  title(s, "Kostenlos ist, was man in der Bahn sieht.\nBezahlt ist, was man am Schreibtisch braucht.");
  const t = [
    ["Kostenlos", MUTED, CARD, [
      ["Länge", "30–75 s, vertikal"],
      ["Inhalt", "Ein Fakt, ein Mythos, ein teurer Fehler"],
      ["Ziel", "Wiedererkennung"],
      ["Menge", "5–8 pro Woche"],
    ]],
    ["Bezahlt", PETROL, "DDE6E3", [
      ["Länge", "6–9 min plus Material"],
      ["Inhalt", "Vollständige Strecke, alle Sonderfälle"],
      ["Ziel", "Das Problem tatsächlich lösen"],
      ["Menge", "2–4 Themen pro Monat"],
    ]],
  ];
  t.forEach((c, i) => {
    const x = M + i * (CW / 2 + 0.2);
    const w = CW / 2 - 0.2;
    card(s, x, 2.75, w, 3.15, c[2]);
    s.addText(c[0], {
      x: x + 0.35, y: 2.95, w: w - 0.7, h: 0.45, margin: 0,
      fontFace: HEAD, fontSize: 22, bold: true, color: c[1],
    });
    c[3].forEach((r, j) => {
      const y = 3.55 + j * 0.58;
      s.addText(r[0].toUpperCase(), {
        x: x + 0.35, y: y, w: 1.35, h: 0.4, margin: 0,
        fontFace: BODY, fontSize: 9.5, bold: true, charSpacing: 1.2, color: MUTED, valign: "middle",
      });
      s.addText(r[1], {
        x: x + 1.75, y: y, w: w - 2.1, h: 0.4, margin: 0,
        fontFace: BODY, fontSize: 13.5, color: INK, valign: "middle",
      });
    });
  });
  foot(s, "Kein Free-Clip ist ein abgeschnittener Teaser. Er muss für sich allein nützlich sein — sonst verbrennt man Vertrauen und Reichweite gleichzeitig.");
  s.addNotes("Diese Regel schützt die Reichweite. Wer Abo-Aufforderungen in die Clips packt, wird von den Plattformen abgestraft.");
}

// ============ 11 · Geschäftsmodell ============
{
  const s = dark();
  kicker(s, "DER AUFGELÖSTE KONFLIKT", true);
  title(s, "Einzelkauf ist der Standard, das Abo die Ausnahme", true);
  s.addText("Das Ideenblatt positioniert sich gegen teure Abos. Das Erwachsenen-Konzept baute eines. Beides geht — wenn man trennt, wofür jemand zahlt.", {
    x: M, y: 1.6, w: 10.5, h: 0.6, margin: 0,
    fontFace: BODY, fontSize: 15, color: ONDARK, lineSpacing: 21,
  });
  const rows = [
    ["", "Einzelkauf", "Abo"],
    ["Anlass", "Ein Problem, einmal", "Eine Lebensphase, über Monate"],
    ["Preis", "4,90 € je Thema", "4,99 € im Monat"],
    ["Risiko", "keins", "Kündigung, sobald gelöst"],
  ];
  rows.forEach((r, i) => {
    const y = 2.75 + i * 0.72;
    if (i > 0) {
      s.addShape(pres.ShapeType.rect, {
        x: M, y: y - 0.06, w: CW, h: 0.012, fill: { color: "3E5F5A" },
      });
    }
    s.addText(r[0].toUpperCase(), {
      x: M, y: y, w: 1.9, h: 0.55, margin: 0,
      fontFace: BODY, fontSize: 10, bold: true, charSpacing: 1.4, color: ONDARK, valign: "middle",
    });
    s.addText(r[1], {
      x: M + 2.1, y: y, w: 4.6, h: 0.55, margin: 0,
      fontFace: i === 0 ? HEAD : BODY, fontSize: i === 0 ? 20 : 15,
      bold: i === 0, color: i === 0 ? ORANGE : WHITE, valign: "middle",
    });
    s.addText(r[2], {
      x: M + 7.0, y: y, w: 4.8, h: 0.55, margin: 0,
      fontFace: i === 0 ? HEAD : BODY, fontSize: i === 0 ? 20 : 15,
      bold: i === 0, color: i === 0 ? WHITE : ONDARK, valign: "middle",
    });
  });
  s.addText("Ein Printable-Verkauf bringt ungefähr so viel Deckungsbeitrag wie ein Abo-Monat — ohne Churn und ohne Lieferpflicht für den Folgemonat.", {
    x: M, y: 5.9, w: CW, h: 0.7, margin: 0,
    fontFace: HEAD, fontSize: 16.5, italic: true, color: ONDARK, lineSpacing: 23,
  });
  s.addNotes("Das Abo enthält alle Printables. Es ist ein Bündelangebot, kein eigener Content-Kanal.");
}

// ============ 12 · Erlösquellen ============
{
  const s = light();
  kicker(s, "EIN THEMA");
  title(s, "Fünf Erlösquellen aus einer Produktion");
  const r = [
    ["Printable-Bündel", "Direktverkauf 4,90 €", "sofort", true],
    ["Kurzvideo und Clips", "Reichweite, keine direkte Monetarisierung", "sofort", false],
    ["Premiumvideo", "Abo", "mittel", false],
    ["Portalseite", "Affiliate, gekennzeichnet", "mittel", false],
    ["Langfassung YouTube", "Werbeerlöse", "spät", false],
  ];
  s.addText("ASSET", { x: M + 0.35, y: 2.35, w: 3.5, h: 0.3, margin: 0, fontFace: BODY, fontSize: 10, bold: true, charSpacing: 1.5, color: MUTED });
  s.addText("ERLÖSQUELLE", { x: M + 4.4, y: 2.35, w: 5.0, h: 0.3, margin: 0, fontFace: BODY, fontSize: 10, bold: true, charSpacing: 1.5, color: MUTED });
  s.addText("ERLÖS AB", { x: M + 10.0, y: 2.35, w: 2.0, h: 0.3, margin: 0, fontFace: BODY, fontSize: 10, bold: true, charSpacing: 1.5, color: MUTED });
  r.forEach((row, i) => {
    const y = 2.75 + i * 0.78;
    card(s, M, y, CW, 0.66, row[3] ? "DDE6E3" : CARD);
    s.addText(row[0], {
      x: M + 0.35, y: y, w: 3.9, h: 0.66, margin: 0,
      fontFace: HEAD, fontSize: 16, bold: true, color: row[3] ? PETROL : INK, valign: "middle",
    });
    s.addText(row[1], {
      x: M + 4.4, y: y, w: 5.4, h: 0.66, margin: 0,
      fontFace: BODY, fontSize: 13.5, color: INK, valign: "middle",
    });
    s.addText(row[2], {
      x: M + 10.0, y: y, w: 1.9, h: 0.66, margin: 0,
      fontFace: BODY, fontSize: 14, bold: true,
      color: row[2] === "sofort" ? ORANGE : MUTED, valign: "middle",
    });
  });
  foot(s, "Werbeerlöse setzen erst nach den YouTube-Aufnahmeschwellen ein. Wer darauf plant, plant auf das langsamste Pferd.");
  s.addNotes("Die Annahme aus dem Ideenblatt, dass Finanzthemen hohe RPM bringen, ist plausibel — muss aber an echten Kanaldaten geprüft werden.");
}

// ============ 13 · Kosten je Thema ============
{
  const s = light();
  kicker(s, "DIE ZAHLEN");
  title(s, "Was ein Thema kostet");
  s.addChart(pres.ChartType.bar, [{
    name: "Erstellungskosten je Thema in Euro",
    labels: ["Printable-Bündel", "Premiumvideo", "Kurzvideo und Clips"],
    values: [650, 1500, 700],
  }], {
    x: M, y: 2.3, w: 7.4, h: 3.7,
    barDir: "col", chartColors: [PETROL, ORANGE, "8FA8A3"], varyColors: true,
    showTitle: false, showLegend: false,
    showValue: true, dataLabelPosition: "outEnd",
    dataLabelColor: INK, dataLabelFontFace: BODY, dataLabelFontSize: 13, dataLabelFormatCode: '#,##0 "€"',
    catAxisLabelColor: INK, catAxisLabelFontFace: BODY, catAxisLabelFontSize: 12,
    valAxisLabelColor: MUTED, valAxisLabelFontFace: BODY, valAxisLabelFontSize: 10,
    valGridLine: { color: "DED8CC", size: 1 }, catGridLine: { style: "none" },
    valAxisMaxVal: 1900, barGapWidthPct: 90,
  });
  card(s, 8.45, 2.3, 4.15, 3.7, "DDE6E3");
  s.addText("650 €", {
    x: 8.8, y: 2.6, w: 3.5, h: 0.85, margin: 0,
    fontFace: HEAD, fontSize: 46, bold: true, color: PETROL,
  });
  s.addText("Mittlere Erstellungskosten eines Printable-Bündels — Fachprüfung wird mit dem Video geteilt.", {
    x: 8.8, y: 3.5, w: 3.5, h: 0.9, margin: 0,
    fontFace: BODY, fontSize: 13, color: INK, lineSpacing: 18,
  });
  s.addText("≈ 200", {
    x: 8.8, y: 4.5, w: 3.5, h: 0.6, margin: 0,
    fontFace: HEAD, fontSize: 34, bold: true, color: ORANGE,
  });
  s.addText("Verkäufe bis Break-even. Danach ist jeder weitere fast reine Marge.", {
    x: 8.8, y: 5.15, w: 3.5, h: 0.7, margin: 0,
    fontFace: BODY, fontSize: 13, color: INK, lineSpacing: 18,
  });
  foot(s, "Alle Beträge sind Planannahmen für das erste Jahr und vor Beauftragung zu schärfen.");
  s.addNotes("Die Videokosten sinken ab dem zweiten Thema deutlich, weil Figur, Objekte und Grammatik stehen.");
}

// ============ 14 · Pilot ============
{
  const s = dark(PETROL_D);
  kicker(s, "PILOT 01", true);
  title(s, "Gewerbe anmelden — was fertig ist", true);
  const st = [
    ["60 s", "Kurzvideo", "7 Szenen, mit Untertiteln"],
    ["5:56", "Premiumvideo", "7 Kapitel, 21 Szenen"],
    ["6", "Blätter Printable", "vollständig ausformuliert"],
    ["28", "Bildaufträge", "Prompts fertig"],
  ];
  st.forEach((t, i) => {
    const x = M + i * (CW / 4);
    s.addText(t[0], {
      x: x, y: 2.45, w: CW / 4 - 0.4, h: 1.0, margin: 0,
      fontFace: HEAD, fontSize: 54, bold: true, color: ORANGE,
    });
    s.addText(t[1], {
      x: x, y: 3.5, w: CW / 4 - 0.4, h: 0.38, margin: 0,
      fontFace: HEAD, fontSize: 18, bold: true, color: WHITE,
    });
    s.addText(t[2], {
      x: x, y: 3.9, w: CW / 4 - 0.4, h: 0.5, margin: 0,
      fontFace: BODY, fontSize: 13, color: ONDARK, lineSpacing: 18,
    });
  });
  s.addShape(pres.ShapeType.roundRect, {
    x: M, y: 4.9, w: CW, h: 1.35, rectRadius: 0.06, fill: { color: "2A4F4A" },
  });
  s.addText("Status: Entwurf vor Fachprüfung", {
    x: M + 0.4, y: 5.1, w: 5.5, h: 0.4, margin: 0,
    fontFace: HEAD, fontSize: 18, bold: true, color: ORANGE,
  });
  s.addText("20 offene Prüfpunkte, 10 belegpflichtige Aussagen. Das Skript nennt bewusst keinen Paragrafen, keine Frist und keine Gebühr — es sagt „die Gebühr deiner Kommune\", nicht einen erfundenen Betrag.", {
    x: M + 0.4, y: 5.52, w: CW - 0.8, h: 0.65, margin: 0,
    fontFace: BODY, fontSize: 13.5, color: ONDARK, lineSpacing: 19,
  });
  s.addNotes("Wichtig für die Runde: Es lagen keine geprüften Quellen vor. Deshalb steht jede belegpflichtige Aussage als offener Punkt im JSON und blockiert die Produktion.");
}

// ============ 15 · Kurzvideo ============
{
  const s = light();
  kicker(s, "PILOT 01 · KOSTENLOS");
  title(s, "Das Kurzvideo: sieben feste Funktionen");
  lead(s, "Die Funktionen liegen fest, nur die Inhalte wechseln. Das macht jedes weitere Thema schneller.", 1.6);
  const sc = [
    ["0:00", "Hook", "Problem benennen, Angst nehmen"],
    ["0:07", "Weiche", "Die erste Prüffrage des Themas"],
    ["0:16", "Zuständigkeit", "Wer, wo, online oder vor Ort"],
    ["0:26", "Unterlagen", "Was man braucht"],
    ["0:37", "Handlung", "Der eigentliche Vorgang"],
    ["0:46", "Der Kern", "Was kaum jemand erwartet"],
    ["0:56", "Abbinder", "Verweis aufs Material"],
  ];
  sc.forEach((t, i) => {
    const y = 2.35 + i * 0.6;
    const hot = i === 5;
    if (hot) card(s, M, y - 0.04, CW, 0.56, "DDE6E3");
    s.addText(t[0], {
      x: M + 0.3, y: y, w: 0.9, h: 0.48, margin: 0,
      fontFace: BODY, fontSize: 13, color: hot ? ORANGE : MUTED, bold: hot, valign: "middle",
    });
    s.addText(t[1], {
      x: M + 1.4, y: y, w: 2.6, h: 0.48, margin: 0,
      fontFace: HEAD, fontSize: 16, bold: true, color: hot ? PETROL : INK, valign: "middle",
    });
    s.addText(t[2], {
      x: M + 4.2, y: y, w: 7.5, h: 0.48, margin: 0,
      fontFace: BODY, fontSize: 13.5, color: INK, valign: "middle",
    });
  });
  s.addText("Szene 6 entscheidet. Jedes Thema braucht einen Punkt, den niemand kommen sieht — hier: eine Anmeldung, mehrere Empfänger.", {
    x: M, y: 6.6, w: CW, h: 0.5, margin: 0,
    fontFace: HEAD, fontSize: 15, italic: true, color: PETROL,
  });
  s.addNotes("Ohne Szene 6 ist der Clip austauschbar. Diese Frage stellen wir bei jedem neuen Thema als Erstes.");
}

// ============ 16 · Premiumvideo ============
{
  const s = light();
  kicker(s, "PILOT 01 · BEZAHLT");
  title(s, "Das Premiumvideo: sieben Kapitel");
  const ch = [
    ["1", "Brauchst du das überhaupt?"],
    ["2", "Haupt- oder Nebengewerbe?"],
    ["3", "Das zuständige Amt finden"],
    ["4", "Die Tätigkeit richtig beschreiben"],
    ["5", "Die Anmeldung durchführen"],
    ["6", "Was danach passiert"],
    ["7", "Die sieben häufigsten Fehler"],
  ];
  ch.forEach((c, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = M + col * (CW / 2 + 0.15), y = 2.3 + row * 0.86;
    const w = CW / 2 - 0.15;
    if (i === 6) card(s, x, y, CW, 0.72, CARD);
    else card(s, x, y, w, 0.72, CARD);
    dot(s, x + 0.28, y + 0.15, c[0]);
    s.addText(c[1], {
      x: x + 0.88, y: y, w: (i === 6 ? CW : w) - 1.2, h: 0.72, margin: 0,
      fontFace: HEAD, fontSize: 17, bold: true, color: PETROL, valign: "middle",
    });
  });
  s.addText("Szenenlänge = Wörter ÷ 2,45 + 1,5 s. Gerechnet, nicht geschätzt — zu hastige Vertonung ist der häufigste Abbruchgrund.", {
    x: M, y: 6.05, w: CW, h: 0.55, margin: 0,
    fontFace: BODY, fontSize: 13.5, color: INK, lineSpacing: 19,
  });
  foot(s, "Kapitel 0 trägt den Beratungsvorbehalt — er steht vorn, nicht im Abspann.");
  s.addNotes("Kapitel 4 ist der häufigste Rückläufer beim Amt, Kapitel 6 der Aha-Moment. Beide sind bewusst lang.");
}

// ============ 17 · Printable ============
{
  const s = light();
  kicker(s, "PILOT 01 · DAS PRODUKT");
  title(s, "Das Starterpaket — sechs Blätter, 4,90 €");
  const bl = [
    ["1", "Checkliste", "Der ganze Weg zum Abhaken"],
    ["2", "Formulierungshilfe", "Zu vage, zu eng, brauchbar"],
    ["3", "Mitnahmeblatt", "Eine Seite für den Termin"],
    ["4", "Was danach kommt", "Fristen der ersten 12 Monate"],
    ["5", "Selbstcheck", "5 Fragen mit Auflösung"],
    ["6", "Angebot oder Rechnung?", "Die Falle nach der Anmeldung"],
  ];
  bl.forEach((b, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = M + col * (CW / 3 + 0.1), y = 2.35 + row * 1.75;
    const w = CW / 3 - 0.2;
    card(s, x, y, w, 1.5, i === 5 ? "DDE6E3" : CARD);
    dot(s, x + 0.3, y + 0.28, b[0]);
    s.addText(b[1], {
      x: x + 0.3, y: y + 0.8, w: w - 0.6, h: 0.35, margin: 0,
      fontFace: HEAD, fontSize: 16.5, bold: true, color: PETROL,
    });
    s.addText(b[2], {
      x: x + 0.3, y: y + 1.14, w: w - 0.6, h: 0.3, margin: 0,
      fontFace: BODY, fontSize: 12.5, color: MUTED,
    });
  });
  s.addText("Blatt 6 entscheidet über Weiterempfehlungen — es löst ein Problem, von dem die Käuferin noch nichts weiß.", {
    x: M, y: 6.0, w: CW, h: 0.5, margin: 0,
    fontFace: HEAD, fontSize: 16, italic: true, color: PETROL,
  });
  foot(s, "Vollständig aus bereits geschriebenen Feldern des Produktionspakets. Es fehlt Layout, nicht Inhalt.");
  s.addNotes("Vertrieb: Gumroad als Kasse, Etsy als Schaufenster, später eigener Shop mit höchster Marge. Newsletter ab dem ersten Verkauf.");
}

// ============ 17b · Website: Start ============
{
  const s = light();
  kicker(s, "GEBAUT UND LOKAL LAUFFÄHIG");
  title(s, "Die Website steht");
  schirm(s, "index", M, 1.95, 8.0);
  const punkte = [
    ["26 Seiten", "Inhalt, Verkauf, Kontobereich, Vertrauen und sechs Rechtsseiten"],
    ["Kein Framework", "Fertige HTML-Dateien, per Doppelklick zu öffnen, kein Server nötig"],
    ["Eine Quelle", "Kopf, Fußzeile und Inhalte kommen aus Bausteinen — nicht 26-mal kopiert"],
  ];
  punkte.forEach((p, i) => {
    const y = 2.15 + i * 1.5;
    dot(s, 9.1, y, i + 1);
    s.addText(p[0], { x: 9.7, y: y - 0.04, w: 3.0, h: 0.4, margin: 0,
      fontFace: HEAD, fontSize: 19, bold: true, color: PETROL, valign: "middle" });
    s.addText(p[1], { x: 9.1, y: y + 0.5, w: 3.6, h: 0.85, margin: 0,
      fontFace: BODY, fontSize: 13, color: INK, lineSpacing: 18 });
  });
  foot(s, "Bildwelt vollständig als Vektorgrafik — keine externen Bilddateien, in heller wie dunkler Darstellung scharf.");
  s.addNotes("Hier live die Seite zeigen: website/index.html im Browser öffnen. Der Umschalter für die dunkle Darstellung sitzt ganz unten in der Fußzeile.");
}

// ============ 17c · Website: Themenseite ============
{
  const s = light();
  kicker(s, "DIE SEITE, AUF DIE ES ANKOMMT");
  title(s, "Die Themenseite ist das Produkt");
  schirm(s, "thema-gewerbe-anmelden", M, 1.95, 7.4);
  const bloecke = [
    ["Stand-Leiste ganz oben", "Über dem Video, nicht im Kleingedruckten. Wer prüft, ob eine Quelle aktuell ist, soll nicht scrollen müssen"],
    ["Kapitel offen sichtbar", "Auch gesperrt. Man sieht, was man noch nicht weiß — die Liste verkauft"],
    ["Eine nächste Handlung", "Farblich abgesetzt. Genau eine Aufgabe, nicht „informiere dich weiter“"],
    ["Disclaimer sichtbar", "Orientierung, keine Beratung — offen statt versteckt"],
  ];
  bloecke.forEach((b, i) => {
    const y = 2.0 + i * 1.15;
    dot(s, 8.5, y + 0.05, null, 0.2);
    s.addText(b[0], { x: 8.85, y: y - 0.06, w: 3.8, h: 0.34, margin: 0,
      fontFace: HEAD, fontSize: 16, bold: true, color: PETROL, valign: "middle" });
    s.addText(b[1], { x: 8.5, y: y + 0.3, w: 4.2, h: 0.72, margin: 0,
      fontFace: BODY, fontSize: 12, color: INK, lineSpacing: 16 });
  });
  foot(s, "Diese Seite ist zugleich die Landingpage für Suchanfragen wie „Gewerbe anmelden“ — deshalb muss sie server-gerendert ausgeliefert werden.");
  s.addNotes("Der wichtigste Unterschied zu jedem YouTube-Ratgeber steht ganz oben: Stand, Prüfer, nächste Prüfung.");
}

// ============ 17d · Website: Kauf, Konto, Recht ============
{
  const s = light();
  kicker(s, "AUCH DAS UNGLAMOURÖSE IST DA");
  title(s, "Kauf, Konto und Rechtliches");
  schirm(s, "produkt-starterpaket", M, 1.95, 5.9);
  schirm(s, "konto", 7.05, 1.95, 5.55);
  const zeilen = [
    ["Einmalkauf im Vordergrund", "4,90 €, kein Abo. Widerrufshinweis vor dem Kauf, nicht danach"],
    ["Anmeldung ohne Passwort", "Link per Mail. Wer einmal 4,90 € zahlt, legt kein Passwort an"],
    ["Sechs Rechtsseiten angelegt", "Impressum, Datenschutz, AGB, Widerruf, Barrierefreiheit, Kündigung"],
  ];
  zeilen.forEach((z, i) => {
    const x = M + i * (CW / 3);
    const w = CW / 3 - 0.4;
    dot(s, x, 5.75, null, 0.2);
    s.addText(z[0], { x: x + 0.35, y: 5.68, w: w - 0.35, h: 0.34, margin: 0,
      fontFace: HEAD, fontSize: 16, bold: true, color: PETROL, valign: "middle" });
    s.addText(z[1], { x: x, y: 6.08, w: w, h: 0.7, margin: 0,
      fontFace: BODY, fontSize: 12.5, color: INK, lineSpacing: 17 });
  });
  s.addShape(pres.ShapeType.roundRect, { x: M, y: 6.85, w: CW, h: 0.42, rectRadius: 0.05,
    fill: { color: "F6E4D3" } });
  s.addText("Die Rechtstexte sind gekennzeichnete Rohentwürfe. Vor dem Livegang gehören sie in die anwaltliche Prüfung.", {
    x: M + 0.25, y: 6.85, w: CW - 0.5, h: 0.42, margin: 0,
    fontFace: BODY, fontSize: 12, bold: true, color: ORANGE, valign: "middle" });
  s.addNotes("Wichtig für die Runde: Struktur steht, Verantwortung nicht. Die Rechtstexte tragen auf jeder Seite einen sichtbaren Entwurfshinweis und alle einzusetzenden Angaben sind markiert.");
}

// ============ 18 · Vorlage ============
{
  const s = dark();
  kicker(s, "SKALIERUNG", true);
  title(s, "Aus dem Piloten wird die Vorlage", true);
  const parts = [
    ["Figurenbibel", "Kunos Beschreibung geht unverändert bei jeder Szene mit"],
    ["Objekt-Bibliothek", "Sechs Bausteine, einmal definiert, immer wiederverwendet"],
    ["Szenengrammatik", "7 Funktionen kurz, 7 Kapitel lang — Felder ausfüllen statt erfinden"],
    ["Prompt-Baukasten", "Platzhalter: eine Figuränderung wird an einer Stelle gepflegt, nicht in 28"],
  ];
  parts.forEach((p, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = M + col * (CW / 2 + 0.15), y = 2.35 + row * 1.85;
    const w = CW / 2 - 0.15;
    s.addShape(pres.ShapeType.roundRect, {
      x: x, y: y, w: w, h: 1.55, rectRadius: 0.06, fill: { color: "2A4F4A" },
    });
    dot(s, x + 0.35, y + 0.3, i + 1);
    s.addText(p[0], {
      x: x + 0.95, y: y + 0.28, w: w - 1.3, h: 0.45, margin: 0,
      fontFace: HEAD, fontSize: 19, bold: true, color: WHITE, valign: "middle",
    });
    s.addText(p[1], {
      x: x + 0.35, y: y + 0.85, w: w - 0.7, h: 0.6, margin: 0,
      fontFace: BODY, fontSize: 13.5, color: ONDARK, lineSpacing: 19,
    });
  });
  s.addText("Ab Thema 2 sinken die Kosten deutlich — es muss nichts Neues erfunden werden.", {
    x: M, y: 6.15, w: CW, h: 0.5, margin: 0,
    fontFace: HEAD, fontSize: 16, italic: true, color: ONDARK,
  });
  s.addNotes("Das ist der eigentliche Wert des Piloten: nicht ein Video, sondern eine wiederholbare Fabrik.");
}

// ============ 19 · Pipeline ============
{
  const s = light();
  kicker(s, "DIE PRODUKTION");
  title(s, "Automatisiert — außer an drei Stellen");
  lead(s, "Der Ablauf läuft über n8n. Drei Stellen tun das ausdrücklich nicht, und genau sie tragen das Vertrauen.", 1.6);
  const gates = [
    ["Gate A", "Fachprüfung", "Das Paket geht erst an die Bildproduktion, wenn jede belegpflichtige Aussage belegt ist. Ohne Beleg wird die Formulierung gestrichen, nicht geraten."],
    ["Gate B", "Endkontrolle", "Sicht- und Hörprüfung auf Figurenkonsistenz und versehentliche Schrift im generierten Bild, bevor veröffentlicht wird."],
    ["Schritt 14", "Wiedervorlage", "Erneute Prüfung zum hinterlegten Datum. Fehlt in fast jeder Content-Pipeline — und ist das Einzige, was den Katalog vor dem Veralten schützt."],
  ];
  gates.forEach((g, i) => {
    const y = 2.5 + i * 1.3;
    card(s, M, y, CW, 1.15, i === 2 ? "DDE6E3" : CARD);
    s.addText(g[0].toUpperCase(), {
      x: M + 0.35, y: y + 0.2, w: 1.7, h: 0.3, margin: 0,
      fontFace: BODY, fontSize: 10, bold: true, charSpacing: 1.5, color: ORANGE,
    });
    s.addText(g[1], {
      x: M + 0.35, y: y + 0.5, w: 2.4, h: 0.45, margin: 0,
      fontFace: HEAD, fontSize: 19, bold: true, color: PETROL,
    });
    s.addText(g[2], {
      x: M + 3.1, y: y + 0.22, w: CW - 3.5, h: 0.8, margin: 0,
      fontFace: BODY, fontSize: 13.5, color: INK, lineSpacing: 19,
    });
  });
  foot(s, "Alles andere — Skript, Bildaufträge, Stimme, Montage, Veröffentlichung, Auswertung — läuft ohne Handgriff.");
  s.addNotes("Die Fachprüfung ist der Engpass und gleichzeitig unser stärkstes Verkaufsargument gegenüber jedem YouTube-Kanal.");
}

// ============ 20 · Recht ============
{
  const s = light();
  kicker(s, "DER TEIL, DER ENTSCHEIDET");
  title(s, "Wir erklären, wie etwas funktioniert —\nnicht, was jemand denken soll.");
  const rules = [
    ["Keine Einzelfallberatung", "Allgemeine Information ist erlaubt, Beratung im Einzelfall nicht. Auch nicht in Kommentaren, Support oder einem Chatbot."],
    ["Keine Zahl ohne Beleg", "Gebühren, Fristen und Grenzwerte nur nach Fachprüfung — im Video und auf dem Printable gleichermaßen."],
    ["Regionale Unterschiede benennen", "Deutschland ist kommunal organisiert. Wer das verschweigt, produziert Frust beim Amt."],
    ["Verbraucherrecht", "Widerrufsbelehrung für digitale Inhalte, Kündigungsbutton beim Abo, Bruttopreise. OSS-Verfahren vor dem ersten Auslandsverkauf klären."],
  ];
  rules.forEach((r, i) => {
    const y = 2.85 + i * 0.92;
    dot(s, M, y + 0.1, null, 0.22);
    s.addText(r[0], {
      x: M + 0.4, y: y, w: 3.6, h: 0.42, margin: 0,
      fontFace: HEAD, fontSize: 16.5, bold: true, color: PETROL, valign: "middle",
    });
    s.addText(r[1], {
      x: M + 4.2, y: y - 0.04, w: CW - 4.2, h: 0.62, margin: 0,
      fontFace: BODY, fontSize: 13.5, color: INK, lineSpacing: 19, valign: "middle",
    });
  });
  foot(s, "Der Satz oben stammt aus dem Ideenblatt. Er ist zugleich Markenkern und juristische Leitplanke.");
  s.addNotes("Was im Ideenblatt aus Haltung geschieht, brauchen wir hier ohnehin aus Haftungsgründen. Das macht die Regel belastbarer.");
}

// ============ 21 · Roadmap ============
{
  const s = light();
  kicker(s, "DER WEG");
  title(s, "Vier Phasen");
  const ph = [
    ["Woche 1–6", "Umsatz ohne Animation", "Fachprüfung. Starterpaket layouten und verkaufen. Zwei weitere Bündel. Newsletter ab dem ersten Verkauf."],
    ["Monat 2–4", "Reichweite", "Pilot 01 produzieren. Kanal starten, Kurzformate ausspielen. Baustein 3 parallel ohne Figur."],
    ["Monat 4–8", "Portal", "Eigener Shop mit höchster Marge. Abo als Bündelangebot. Fristenassistent. Affiliate-Partner."],
    ["ab Monat 9", "Ausbau", "Weitere Reihen. YouTube-Werbeerlöse nach den Schwellen. Mehrsprachigkeit. B2B-Lizenzen."],
  ];
  ph.forEach((p, i) => {
    const x = M + i * (CW / 4);
    const w = CW / 4 - 0.35;
    dot(s, x, 2.4, i + 1);
    if (i < 3) {
      s.addShape(pres.ShapeType.rect, {
        x: x + 0.5, y: 2.6, w: CW / 4 - 0.62, h: 0.02, fill: { color: "D5CFC2" },
      });
    }
    s.addText(p[0].toUpperCase(), {
      x: x, y: 3.05, w: w, h: 0.3, margin: 0,
      fontFace: BODY, fontSize: 10, bold: true, charSpacing: 1.4, color: ORANGE,
    });
    s.addText(p[1], {
      x: x, y: 3.38, w: w, h: 0.75, margin: 0,
      fontFace: HEAD, fontSize: 19, bold: true, color: PETROL, lineSpacing: 24,
    });
    s.addText(p[2], {
      x: x, y: 4.2, w: w, h: 1.6, margin: 0,
      fontFace: BODY, fontSize: 13, color: INK, lineSpacing: 18,
    });
  });
  foot(s, "Baustein 1 bleibt der Start. Baustein 4 wird sein erster Beweis.");
  s.addNotes("Reihenfolge bewusst: Das Material verdient Geld, während die Animation noch produziert wird.");
}

// ============ 22 · Entscheidungen ============
{
  const s = dark(PETROL_D);
  kicker(s, "HEUTE ZU ENTSCHEIDEN", true);
  title(s, "Vier Punkte", true);
  const dec = [
    ["Fachprüfung", "Welcher Berufsträger, welches Modell — pauschal je Thema oder Retainer. Blockiert Printable und Video gleichzeitig.", true],
    ["Markenrecherche", "Wer beauftragt DPMA und EUIPO, bis wann? Vorher kein Logo, keine Domain, kein Shop.", true],
    ["Stimme", "Echte Sprecherin oder lizenzierte synthetische Stimme. Muss über alle Folgen identisch bleiben.", false],
    ["Vertriebsstart", "Gumroad als Kasse, Etsy als Schaufenster. Ein Preis für alle Bündel, keine Staffelung.", false],
  ];
  dec.forEach((d, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = M + col * (CW / 2 + 0.15), y = 2.35 + row * 1.95;
    const w = CW / 2 - 0.15;
    s.addShape(pres.ShapeType.roundRect, {
      x: x, y: y, w: w, h: 1.6, rectRadius: 0.06,
      fill: { color: d[2] ? "3A6560" : "2A4F4A" },
    });
    dot(s, x + 0.35, y + 0.32, i + 1);
    s.addText(d[0], {
      x: x + 0.95, y: y + 0.3, w: w - 1.3, h: 0.45, margin: 0,
      fontFace: HEAD, fontSize: 21, bold: true, color: d[2] ? ORANGE : WHITE, valign: "middle",
    });
    s.addText(d[1], {
      x: x + 0.35, y: y + 0.88, w: w - 0.7, h: 0.65, margin: 0,
      fontFace: BODY, fontSize: 13.5, color: d[2] ? WHITE : ONDARK, lineSpacing: 19,
    });
  });
  s.addText("Die ersten beiden blockieren die Produktion. Alles andere kann warten.", {
    x: M, y: 6.35, w: CW, h: 0.5, margin: 0,
    fontFace: HEAD, fontSize: 17, italic: true, color: ONDARK,
  });
  s.addNotes("Ziel der Sitzung: Punkt 1 und 2 mit Namen und Datum verlassen.");
}

pres.writeFile({ fileName: "/home/user/Anima/praesentation/Kuno-Konzept.pptx" })
  .then(f => console.log("geschrieben:", f));

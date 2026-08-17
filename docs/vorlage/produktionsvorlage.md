# Produktionsvorlage

**Die feste Vorlage für alle Themen.** Aus Pilot 01 („Gewerbe anmelden") abgeleitet. Wer ein neues
Thema produziert, füllt diese Vorlage aus und ändert nichts an ihrer Struktur.

---

## 1. Was aus den beiden Konzeptständen zusammengeführt wurde

| Element | Herkunft | Entscheidung |
|---|---|---|
| Erklärfigur | Model Sheet aus dem Konzeptstand ChatGPT | **Übernommen**, aber umbenannt: aus „Klaro" wird **Kuno**. Klaro ist mehrfach belegt, unter anderem im Bildungsumfeld. Ersetzt auch die frühere Arbeitsfigur „Doc Klar". |
| Szenenstruktur Kurzvideo, Kapitelstruktur Premium | Konzeptstand ChatGPT | **Übernommen**, Timings neu gerechnet. |
| Erzählwelt „Der Apparat" | Konzeptstand Claude | **Verworfen.** Zu düster und zu nah an der alten Serie. Ersetzt durch die helle, kulissenfreie Bildwelt aus Kunos Model Sheet. |
| Nebenfiguren (Frau Paragraf, Bote 7, Die Frist) | Konzeptstand Claude | **Gestrichen.** Ihre Funktionen übernehmen einfache Objekte: der orangefarbene Rahmen, der Umschlag mit Vervielfältigung, der Zeitstrahl. Grund unten. |
| Unseriöse Rechnungen nach der Anmeldung | Konzeptstand Claude | **Ergänzt** als eigener Beat in Kapitel 6 und als Testfrage 5. |
| „Die teuerste Zahl im Formular" | Konzeptstand Claude | **Ergänzt** als Abbinder-Hook auf die Folgeepisode. |
| Stand-Datum, Fachprüfung, Änderungslog | Konzeptstand Claude | **Übernommen** als Pflichtfelder im JSON. |
| n8n-Pipeline, JSON-Ausgabe | Konzeptstand ChatGPT | **Übernommen**, um zwei Freigabe-Gates erweitert. |

### Warum die Nebenfiguren gestrichen wurden

Jede zusätzliche Figur muss über hunderte Shots hinweg identisch aussehen. Bei Kuno rechtfertigt
das Model Sheet diesen Aufwand, weil er die Marke trägt. Bei einer Sachbearbeiterin, die in einer
Szene vorkommt, rechtfertigt er ihn nicht — dort kostet Inkonsistenz mehr, als die Figur einbringt.
Deshalb: **ein orangefarbener Rahmen um die kritische Zeile statt einer zweiten Figur.** Dieselbe
Regel gilt für Beispielpersonen wie Tom und Anna — sie werden gesprochen und als Objektgruppen
gezeigt, nie als Figuren gerendert.

Das ist eine Regel, keine Ausnahme für den Piloten: **Nur Kuno ist eine Figur. Alles andere ist
Objekt oder Licht.**

---

## 2. Figurenbibel Kuno

Der folgende Text wird bei **jeder** Szene unverändert mitgegeben. Er ist die verbindliche Fassung.

> Kuno, eine sympathische männliche Erklärfigur im Alter von etwa 45 Jahren. Dunkles,
> zurückgekämmtes Haar mit einer markanten silbernen Strähne, kurzer gepflegter Bart, runde
> orangefarbene Brille, petrolfarbenes Overshirt, cremefarbenes Oberteil, dunkle Hose, orangefarbene
> Sneaker und eine Smartwatch. Hochwertige stilisierte 3D-Animationsoptik, freundlich, kompetent,
> humorvoll und für erwachsene Zuschauer gestaltet. Gesicht, Kleidung, Körperbau und Farben müssen in
> allen Szenen unverändert bleiben.

An Higgsfield geht die **englische Fassung** (`figur.charakter_prompt_en` im JSON). Bildmodelle setzen
englische Prompts erheblich stabiler um; die deutsche Fassung bleibt die Grundlage für Redaktion und
Freigabe.

**Verboten:** Ähnlichkeit zu Maestro, langer weißer Bart, Laborkittel, kindliche Umgebung.

**Spielweise:** ruhige Bewegungen, eine Geste pro Aussage, direkte Ansprache in die Kamera, nie
belehrend, nie zynisch.

---

## 3. Bildwelt: hell und aufgeräumt

**Kein Ort, keine Architektur, keine Kulisse.** Kuno steht frei auf warmem Off-White — genau wie auf
seinem Model Sheet. Objekte fliegen ein, erklären ihre Sache und verschwinden wieder. Freundlich,
modern, ruhig. Höchstens drei Dinge gleichzeitig im Bild.

Das spart Geld und Nerven: Wer keine Räume baut, muss sie auch nicht über hundert Folgen konsistent
halten. Und es hält die Haltung sauber — wir erklären eine Sache, statt eine Behördenwelt zu
inszenieren, über die man sich aufregen soll.

### Objekt-Bibliothek

Diese sechs Bausteine decken praktisch jedes Thema ab. Sie werden einmal definiert und immer wieder
benutzt.

| Baustein | Dramaturgische Funktion |
|---|---|
| **Der freie Raum** | Direkte Ansprache, Einstieg, Abbinder |
| **Schwebende Objekte** | Unterlagen, Aufzählungen, Beispiele |
| **Die Weiche** — zwei helle Pfeile am Boden | Entscheidungen, Abgrenzungen |
| **Das Tablet als Fenster** | Suchwege, Formulare, „so machst du das" |
| **Der Zeitstrahl** | Abläufe, Fristen, was wann kommt |
| **Die Verteilung** — ein Blatt wird zu vieren | Ein Vorgang, mehrere Empfänger |

### Farben

| Rolle | Wert |
|---|---|
| Grund (warmes Off-White) | `#F5F2EC` |
| Petrol (Kunos Overshirt) | `#2E5A54` |
| Signal-Orange (Kunos Brille, Hervorhebung) | `#C25508` |
| Neutralgrau (alle Objekte) | `#D8DAD6` |
| Tinte | `#191D1B` |

**Nur Kunos Petrol und Orange sind Farbe. Alles andere ist helles Neutralgrau.** Orange markiert das,
worauf es in der Szene ankommt — sonst nichts.

### Ausdrücklich nicht

Keine Amtsflure, keine Aktenschränke, keine Stempel, keine Maschinen oder Rohre, keine gedeckte
Bürokratie-Ästhetik, keine düstere Stimmung, keine überfüllten Bilder. Diese Verbote stehen als
Negativ-Prompt in jedem Szenenauftrag.

### Die wichtigste Bildregel

> **Alle Schilder, Formulare, Ausweise und Bildschirme werden leer gerendert.
> Jede Beschriftung entsteht in der Montage.**

KI-generierte Schrift ist unzuverlässig. In einem Behördenkontext ist ein verunglücktes Wort auf einem
Formular kein Schönheitsfehler, sondern ein Glaubwürdigkeitsschaden.

### Sounddesign

Weiche Pops, wenn ein Objekt einfliegt. Ein leises Whoosh bei Übergängen. Ein heller, freundlicher Ton
bei jeder Bestätigung. Sparsam eingesetzt — das Sounddesign begleitet, es spielt sich nicht vor.

---

## 4. Szenengrammatik

### Kurzvideo — 7 Szenen, 60 Sekunden, 9:16

Die Funktionen liegen fest. Nur die Inhalte wechseln.

| # | Funktion | Dauer | Wörter |
|---|---|---|---|
| 1 | **Hook** — Problem benennen, Angst nehmen | 7 s | ~18 |
| 2 | **Weiche** — die erste Prüffrage des Themas | 9 s | ~23 |
| 3 | **Zuständigkeit** — wer, wo, online oder vor Ort | 10 s | ~25 |
| 4 | **Unterlagen** — was man braucht | 11 s | ~28 |
| 5 | **Handlung** — der eigentliche Vorgang | 9 s | ~22 |
| 6 | **Der überraschende Kern** — was kaum jemand erwartet | 10 s | ~24 |
| 7 | **Abbinder** — Verweis aufs Portal, ohne Abo-Aufforderung | 4 s | ~10 |

Szene 6 ist die wichtigste. Jedes Thema braucht **einen** Punkt, den das Publikum nicht kommen sieht.
Ohne diesen Punkt ist der Clip austauschbar. Bei „Gewerbe anmelden" ist es: eine Anmeldung, mehrere
Empfänger.

### Premiumvideo — 7 Kapitel plus Rahmen, 4–6 Minuten, 16:9

| Kapitel | Funktion |
|---|---|
| 0 | **Einstieg** — Versprechen und Disclaimer. Der Disclaimer steht vorn, nicht im Abspann. |
| 1 | **Brauchst du das überhaupt?** — die Grundsatzweiche |
| 2 | **In welcher Konstellation?** — Sonderfälle, die die Hälfte betreffen |
| 3 | **Wer ist zuständig?** — Behörde, Portal, regionale Unterschiede |
| 4 | **Die eine Stelle, an der es hakt** — der häufigste Rückläufer, mit Gegenbeispiel |
| 5 | **Der Vorgang** — Formular oder Antrag Zeile für Zeile |
| 6 | **Was danach passiert** — Folgepflichten und die Falle danach |
| 7 | **Die häufigsten Fehler** — genau sieben, rhythmisch aufgezählt |
| 8 | **Abbinder** — eine nächste Handlung plus Hook auf die Folgeepisode |

---

## 5. Die fünf Redaktionsregeln

1. **Eine nächste Handlung.** Jedes Video endet mit genau einer konkreten Aufgabe. Nicht „informiere
   dich weiter", sondern: öffne diese Seite, such diesen Begriff, gleich das mit der Checkliste ab.
2. **Keine Zahl ohne Beleg.** Gebühren, Fristen, Grenzwerte und Paragrafen stehen nur dann im Skript,
   wenn die Fachprüfung sie belegt hat. Bis dahin gilt die Formulierung „die Gebühr deiner Kommune",
   nicht ein erfundener Betrag.
3. **Regionale Unterschiede immer benennen.** Deutschland ist kommunal organisiert. Wer das
   verschweigt, produziert Widerspruch in den Kommentaren und Frust beim Amt.
4. **Abgrenzung zur Beratung steht vorn.** Orientierung ja, Einzelfallberatung nein — im Video, auf
   der Portalseite und unter der Checkliste.
5. **Der Free-Clip ist kein abgeschnittener Teaser.** Er muss für sich allein nützlich sein. Der
   Abbinder verweist auf die Vollständigkeit, nicht auf eine zurückgehaltene Antwort.

---

## 6. Prompt-Baukasten für Higgsfield

Jeder Szenen-Prompt wird aus vier Bausteinen zusammengesetzt. Die Platzhalter `[KUNO_BASE]` und
`[STAGE_BASE]` werden in n8n vor dem Absenden ersetzt — im JSON stehen sie als Platzhalter, damit
eine Änderung an der Figur nicht in 27 Szenen einzeln nachgezogen werden muss.

```
[KUNO_BASE]          → figur.charakter_prompt_en
--- SHOT: …           → Kameraeinstellung, Handlung, Emotion, Bewegung
--- SET: [STAGE_BASE] → helle Bühne + Bildregel „alle Schilder leer"
--- Format            → Vertical 9:16 (Kurzvideo) | Widescreen 16:9 (Premium)
```

Dazu immer der Negativ-Prompt aus `figur.negativ_prompt`:

```
no text, no letters, no numbers, no signage lettering, no logos, no watermark,
no long white beard, no lab coat, no childish or classroom environment,
no office interior, no corridors, no machinery, no pipes, no rubber stamps,
no filing cabinets, no dark or gloomy mood, no clutter,
no extra people unless specified, no distorted hands
```

**Kompositionsregel:** Unteres Drittel freihalten. Bei 9:16 zusätzlich das obere Sechstel, weil
TikTok und Instagram dort ihre eigenen Bedienelemente einblenden.

---

## 7. Timing

Szenenlängen werden **gerechnet, nicht geschätzt**:

```
Dauer = Wörter / 2,45 + 1,5 Sekunden
```

2,45 Wörter pro Sekunde ist Kunos ruhiges Tempo, die 1,5 Sekunden sind Atem- und Schnittpuffer.
Ändert sich ein Sprechertext, wird die Timeline neu gerechnet — nicht schneller gesprochen. Ein zu
schnell gesprochenes Erklärvideo ist der häufigste Grund, warum Leute abbrechen.

Ausnahme: rhythmische Aufzählungen wie die sieben Fehler dürfen bewusst langsamer laufen, weil das
Sounddesign den Takt trägt.

---

## 8. Montage

- Alle Schriften werden in der Montage gesetzt, nie im generierten Bild.
- Untertitel: maximal zwei Zeilen, maximal 42 Zeichen je Zeile, Mindeststandzeit 1,2 Sekunden,
  Umbruch an Sinngrenzen.
- Musik: zurückhaltendes Bett, kein Beat-Druck, senkt sich unter jedem Sprechertext ab.
- Stand-Einblendung am Ende jedes Premiumvideos: Stand, geprüft von, nächste Prüfung. Im Video, nicht
  nur in der Beschreibung.

---

## 9. Ergebnis pro Thema

| Ergebnis | Umfang | Erlösquelle |
|---|---|---|
| **Printable-Bündel** | 6 Blätter, A4, druckoptimiert | **Direktverkauf 4,90 €** |
| Premiumvideo | 4–6 min, 16:9 | Abo 4,99 € / Monat |
| Kurzvideo | 60 s, 9:16, frei zugänglich | Reichweite |
| Abgeleitete Clips | 5 vertikale Cutdowns aus dem Premiumvideo | Reichweite |
| Langfassung auf YouTube | 16:9 | Werbeerlöse, erst nach den Aufnahmeschwellen |
| Portalseite | Titel, Slug, Meta-Description, Teaser, Kapitelübersicht, Stand-Anzeige | Affiliate, gekennzeichnet |
| Social | Text je Plattform plus 5 Hashtags | Reichweite |

Zwei Dinge daran sind wichtiger, als sie aussehen.

**Das Printable ist das erste fertige Produkt, nicht das letzte.** Checkliste und Wissenstest stehen
bereits im Produktionspaket — es fehlt Layout, nicht Inhalt. Dieselbe Fachprüfung gibt Printable und
Video frei. Deshalb steht die Regel: **Das Printable geht in den Verkauf, bevor der erste Frame
gerendert ist.** Es amortisiert in Hunderten von Verkäufen, das Video in Tausenden von Abo-Monaten.

**Die abgeleiteten Clips sind der Marketing-Motor.** Die Langfassung finanziert das Short-Form mit,
statt dass beides getrennt produziert wird.

### Printable-Aufbau

Sechs Blätter, feste Funktionen — wie die Szenengrammatik:

| Blatt | Funktion |
|---|---|
| 1 | **Checkliste** — der ganze Weg zum Abhaken |
| 2 | **Formulierungshilfe** — das Feld, an dem es hakt, mit Platz für die eigene Fassung |
| 3 | **Mitnahmeblatt** — eine Seite, die man zum Termin mitnimmt |
| 4 | **Was danach kommt** — Fristen- und Aufgabenkalender |
| 5 | **Selbstcheck** — die fünf Testfragen mit Auflösung auf der Rückseite |
| 6 | **Das Blatt, das niemand erwartet** — die Falle, von der die Käuferin noch nichts weiß |

Blatt 6 entscheidet über Weiterempfehlungen. Bei „Gewerbe anmelden" ist es das Erkennungsblatt
„Angebot oder Rechnung?". Jedes Thema braucht sein eigenes Blatt 6 — dieselbe Anforderung wie an
Szene 6 des Kurzvideos.

---

## 10. JSON-Struktur

Das Produktionspaket ist die einzige Quelle der Wahrheit. Alles andere — Drehbuch, Portalseite,
Higgsfield-Aufträge — wird daraus erzeugt.

```
meta              pilot_id, thema, titel, reihe, staffel, episode, stand, status
lernziel          hauptziel, teilziele[], eine_naechste_handlung
figur             charakter_prompt_de/en, referenzbild, negativ_prompt, verbote[], spielweise[]
bildwelt          beschreibung, objekt_bibliothek[], farben, farbregel, verbote[]
kurzvideo         format, laenge_sek, szenen[], untertitel[]
premiumvideo      format, laenge_sek, kapitel[] → szenen[], untertitel_regel
checkliste        titel, hinweis, abschnitte[] → punkte[]
wissenstest       fragen[] → frage, antworten[], richtig, erklaerung
portalseite       titel, slug, meta_description, teaser, kapiteluebersicht[], disclaimer
social            tiktok, instagram, youtube_shorts, hashtags[]
quellen           status, zu_belegen[], empfohlene_quellenarten[]
fachpruefung      status, geprueft_von, datum, naechste_pruefung, aenderungslog[]
produktion        sprecher, montage, abgeleitete_clips[]
```

Jede Szene:

```
id  funktion  von_sek  bis_sek  sprechertext  emotion  bild  kamera
texteinblendung{text, position, zeitpunkt_sek}  higgsfield_prompt  fachpruefung_offen[]
```

`fachpruefung_offen` ist das wichtigste Feld. Es hält fest, welche Aussage in dieser Szene noch nicht
belegt ist. Solange irgendwo ein Eintrag steht, geht das Paket nicht in Produktion.

**Szenen-IDs:** `K-S01` bis `K-S07` für das Kurzvideo, `P-K{Kapitel}-S{Nr}` für das Premiumvideo.
Diese IDs tragen durch die gesamte Pipeline bis in die Dateinamen der gerenderten Shots.

---

## 11. n8n-Pipeline

Der Ablauf aus dem Konzeptstand, um zwei Sperren erweitert. Beide sind der Grund, warum das Portal
Vertrauen aufbauen kann — automatisiert wird alles außer der Verantwortung.

| # | Schritt | Sperre |
|---|---|---|
| 1 | Thema erhält Status „Produktion starten" | |
| 2 | n8n liest Thema, Lernziel und Quellen aus der Datenbank | |
| 3 | Claude erzeugt das Produktionspaket als JSON | |
| 4 | **Fachprüfung** durch Berufsträger | **Gate A** — Paket geht nur weiter, wenn `quellen.zu_belegen` vollständig belegt und alle `fachpruefung_offen` geleert sind |
| 5 | Redaktionelle Freigabe des Skripts | |
| 6 | Szenen an Higgsfield, Platzhalter werden ersetzt | |
| 7 | Sprecherstimme erzeugen | |
| 8 | Szenen, Stimme, Musik, Untertitel montieren | |
| 9 | Endkontrolle | **Gate B** — Sicht- und Hörprüfung auf Figurenkonsistenz und versehentliche Schrift im Bild |
| 10 | Langfassung auf der Website veröffentlichen, `stand` und `geprueft_von` setzen | |
| 11 | Kurzfassung an Metricool beziehungsweise die Plattformen | |
| 12 | Links und Veröffentlichungsdaten in die Datenbank | |
| 13 | Auswertung nach 7 und 30 Tagen: Reichweite, Klicks, neue Abos | |
| 14 | **Wiedervorlage** zum Datum `naechste_pruefung` | Ohne diesen Schritt veraltet der Katalog genau so wie jeder YouTube-Ratgeber |

Schritt 14 fehlt in den meisten Content-Pipelines und ist das Einzige, was ein bezahltes Portal
dauerhaft von kostenlosen Videos unterscheidet.

---

## 12. Was beim nächsten Thema zu tun ist

1. Thema und Lernziel festlegen, eine nächste Handlung definieren.
2. Geprüfte Quellen sammeln, **bevor** geschrieben wird.
3. Vorlage ausfüllen: 7 Kurzvideo-Szenen, 7 Premium-Kapitel.
4. Für Szene 6 des Kurzvideos den einen überraschenden Punkt bestimmen. Wenn es keinen gibt, ist das
   Thema noch nicht verstanden.
5. Bausteine aus der Objekt-Bibliothek wählen. Kein neuer Baustein ohne guten Grund.
6. Timeline rechnen, nicht schätzen.
7. Fachprüfung, dann Produktion.

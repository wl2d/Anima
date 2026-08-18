# Webseiten-Struktur

Zum Prototyp `kuno-web.html`. Acht Seiten, die zusammen den vollständigen Weg von der Suchanfrage
bis zum Kauf abbilden.

---

## Seitenbaum

```
/                        Startseite
├── /themen              Themenwelten (6 Reihen)
│   └── /themen/gruenden Reihe: Gründen und Selbstständigkeit (10 Themen)
│       └── /gewerbe-anmelden      Themenseite  ← die eigentliche Landingpage
├── /material            Material-Übersicht
│   └── /material/gruender-starterpaket   Produktseite
├── /so-arbeiten-wir     Vertrauensseite
└── /rechtliches         Impressum, Datenschutz, AGB, Widerruf, Barrierefreiheit
```

---

## Die Themenseite ist das Produkt

Alles andere ist Navigation. Diese eine Seite muss vier Dinge gleichzeitig leisten, und ihre
Reihenfolge ist bewusst gewählt:

| Reihenfolge | Block | Warum genau hier |
|---|---|---|
| 1 | **Stand-Leiste** | Direkt unter der Überschrift, noch über dem Video. Wer prüft, ob eine Quelle aktuell ist, soll nicht scrollen müssen. Das ist das Verkaufsargument gegen jeden YouTube-Ratgeber |
| 2 | **Kurzvideo und fünf Schritte** | Kostenlos und vollständig. Wer nur die Grundfrage hat, geht hier zufrieden weg — das ist gewollt |
| 3 | **Kapitelliste des Premiumvideos** | Sichtbar, aber gesperrt. Die Liste selbst verkauft: Man sieht, was man noch nicht weiß |
| 4 | **Eine nächste Handlung** | Farblich abgesetzt, in Petrol. Kein „informiere dich weiter", sondern genau eine Aufgabe |
| 5 | **Häufige Fehler** | Nach dem Kaufangebot, nicht davor. Wer nicht kauft, bekommt trotzdem etwas |
| 6 | **Disclaimer** | Sichtbar, nicht im Kleingedruckten |

**SEO-Konsequenz:** Diese Seite ist die Landingpage für Suchanfragen wie „Gewerbe anmelden". Sie
muss server-gerendert ausgeliefert werden, nicht als leere Hülle mit nachgeladenem Inhalt.

---

## Was im Prototyp bewusst so aussieht

- **Der Preis steht im Header.** Nicht versteckt. Wer 4,90 € sieht, klickt ohne Argwohn weiter.
- **Kein Abo im Vordergrund.** Es kommt erst auf der Produktseite als Nebensatz vor. Der Einzelkauf
  ist der Standardweg.
- **Themen ohne Datum sind sichtbar „in Arbeit".** Ehrlicher als eine Liste, die Vollständigkeit
  vortäuscht, und sie zeigt, dass das Ding lebt.
- **Der orangefarbene Punkt** in der Wortmarke ist dasselbe Motiv wie in der Bildwelt: Orange
  markiert das, worauf es ankommt.
- **Die Reihe ist nummeriert.** Weil die Reihenfolge die echte Prozessreihenfolge ist — das ist der
  Produktwert gegenüber einer Playlist.

---

## Was der Prototyp noch nicht kann

Bewusst weggelassen, weil es die Strukturfrage nicht beantwortet:

| Fehlt | Wann nötig |
|---|---|
| Login und Zugangsschutz | Mit dem eigenen Shop, nicht vorher |
| Echter Kaufvorgang | Läuft zuerst über Gumroad, nicht über die eigene Seite |
| Suchfunktion | Ab etwa 20 Themen |
| Fristenassistent | Phase 3 |
| Newsletter-Anmeldung | **Fehlt und wird gebraucht** — gehört auf Startseite und Themenseite, sobald verkauft wird |

---

## Nächste Schritte am Prototyp

1. **Newsletter-Block ergänzen** — die einzige echte Lücke.
2. **Mobile Ansicht durchgehen.** Der Prototyp ist responsiv, aber die Themenseite ist lang; die
   Reihenfolge der Blöcke auf dem Telefon prüfen.
3. **Zweite Themenseite anlegen**, sobald Thema 2 steht — erst dann zeigt sich, ob die Vorlage trägt.
4. **Echte Texte gegen die Fachprüfung spiegeln.** Im Prototyp stehen die Formulierungen aus dem
   ungeprüften Skript.

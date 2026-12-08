---
name: Lohnt es?
description: Der Rechner, den dein Warenkorb hasst.
colors:
  paper-grey: "#f4f4f2"
  receipt-white: "#ffffff"
  carbon-tint: "#e6e7e5"
  hairline: "#d3d6d5"
  steel-border: "#7f878a"
  graphite-ink: "#1f2527"
  faded-ink: "#596265"
  anthracite: "#293133"
  on-anthracite: "#ffffff"
  signal-orange: "#f26b1d"
  on-signal-orange: "#1f2527"
  burnt-orange: "#a3440b"
  receipt-red: "#b42318"
  warning-ochre: "#c99700"
  night-paper: "#121516"
  night-surface: "#1f2527"
  night-tint: "#293133"
  night-hairline: "#353e41"
  night-border: "#6f787b"
  night-ink: "#eef0ef"
  night-faded-ink: "#a3abad"
  night-anthracite: "#343d40"
  night-signal-orange: "#ff7a2e"
  night-burnt-orange: "#ff9a5c"
  night-red: "#ff8a80"
  night-ochre: "#f2c94c"
typography:
  headline:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 700
    lineHeight: 1.2
  verdict:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.5
  title:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
  small:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  meta:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  control: "0.5rem"
  card: "0.75rem"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1rem"
  xl: "2rem"
components:
  button-primary:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.on-signal-orange}"
    rounded: "{rounded.control}"
    padding: "0.6rem 1rem"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.burnt-orange}"
    rounded: "{rounded.control}"
    padding: "0.6rem 1rem"
  button-danger:
    backgroundColor: "transparent"
    textColor: "{colors.receipt-red}"
    rounded: "{rounded.control}"
    padding: "0.6rem 1rem"
  input-text:
    backgroundColor: "{colors.paper-grey}"
    textColor: "{colors.graphite-ink}"
    rounded: "{rounded.control}"
    padding: "0.6rem 0.7rem"
  segmented-option:
    backgroundColor: "transparent"
    textColor: "{colors.graphite-ink}"
    padding: "0.4rem 0.9rem"
  segmented-option-selected:
    backgroundColor: "{colors.anthracite}"
    textColor: "{colors.on-anthracite}"
    padding: "0.4rem 0.9rem"
  day-chip:
    backgroundColor: "transparent"
    textColor: "{colors.graphite-ink}"
    rounded: "{rounded.control}"
    padding: "0.4rem 0.5rem"
    width: "2.6rem"
  day-chip-selected:
    backgroundColor: "{colors.anthracite}"
    textColor: "{colors.on-anthracite}"
    rounded: "{rounded.control}"
    padding: "0.4rem 0.5rem"
    width: "2.6rem"
  card:
    backgroundColor: "{colors.receipt-white}"
    textColor: "{colors.graphite-ink}"
    rounded: "{rounded.card}"
    padding: "1rem"
  verdict-box:
    backgroundColor: "{colors.carbon-tint}"
    textColor: "{colors.graphite-ink}"
    rounded: "{rounded.control}"
    padding: "0.75rem"
---

# Design System: Lohnt es?

## Overview

**Creative North Star: „Der Kassenzettel“**

„Lohnt es?“ sieht aus wie ein Beleg: graues Papier, Graphit-Tinte, sauber gesetzte Zeilen, nichts Überflüssiges. Die Oberfläche ist absichtlich nüchtern, damit genau eine Stelle laut werden darf: das Urteil. Der Kassenzettel rechnet ehrlich und unaufgeregt, der Kommentar darunter stichelt. Diese Spannung zwischen trockener Zahl und frechem Satz ist der Charakter der App.

Die Dichte ist die einer schmalen Spalte (höchstens 40rem), die am Handy wie am Desktop gleich gelesen wird: von oben nach unten, eine Karte nach der anderen. Es gibt keine Bilder, keine Illustrationen, keine Schatten und keine Webfonts; Tiefe entsteht nur durch Tonstufen und feine Linien. Farbe ist Signal, nicht Dekoration.

Die Palette ist ein Ausgangspunkt (abgeleitet aus einem persönlichen Brand-System: Graphit, Orange für die Hauptaktion, Anthrazit für Auswahl) und darf für „Lohnt es?“ weiterentwickelt werden. Der Kassenzettel-Gedanke ist die Konstante, nicht die einzelnen Hex-Werte.

**Key Characteristics:**
- Graphit auf hellem Papiergrau, im Dunkelmodus helle Tinte auf fast schwarzem Grund
- Orange ist das einzige warme Signal; Anthrazit markiert Auswahl
- Systemschrift, kräftige Labels (600), kein Webfont
- Flach: Linien und Tonstufen statt Schatten
- Ein einziger lauter Moment: das Verdict mit seiner farbigen Kante

## Colors

Kühles Graphit und Papiergrau tragen alles, ein Signalorange und eine vierstufige Eskalationskante sorgen für die wenigen warmen Momente.

### Primary
- **Signalorange** (`signal-orange`, dunkel `night-signal-orange`): Hauptaktion (gefüllter Button, aktive Ansicht), App-Symbol, `theme-color` der installierten App, Kante des Verdicts auf Stufe 3. Beschriftung darauf in Graphit (`on-signal-orange`), nie in Weiß.
- **Gebranntes Orange** (`burnt-orange`, dunkel `night-burnt-orange`): die textfähige Variante des Orange: Schrift und Rahmen sekundärer Buttons, Fokusring, Slider-Füllung. Immer dann, wenn Orange als Text oder Linie auf hellem Grund lesbar sein muss.

### Secondary
- **Anthrazit** (`anthracite`, dunkel `night-anthracite`): gewählter Zustand in Segment-Umschaltern (Darstellung, Monats-/Jahresnetto) und Wochentag-Chips. Text darauf in `on-anthracite`.

### Tertiary
- **Belegrot** (`receipt-red`, dunkel `night-red`): Fehlertexte, ungültige Felder, der Lösch-Button und die Kante des Verdicts auf Stufe 4.
- **Warnocker** (`warning-ochre`, dunkel `night-ochre`): nur die Kante des Verdicts auf Stufe 2. Nie für Text (zu wenig Kontrast).

### Neutral
- **Papiergrau** (`paper-grey` / `night-paper`): Seitenhintergrund, auch Hintergrund der Textfelder (das Feld „sinkt“ in die Karte).
- **Belegweiß** (`receipt-white` / `night-surface`): Karten.
- **Durchschlag** (`carbon-tint` / `night-tint`): Hintergrund des Ergebniskastens, eine Stufe dunkler als die Karte.
- **Haarlinie** (`hairline` / `night-hairline`): Kartenrahmen, Trennlinie vor der Zusammenfassung.
- **Stahlrand** (`steel-border` / `night-border`): Rahmen von Eingabefeldern, Segmenten und Chips; Kante des Verdicts auf Stufe 1.
- **Graphit-Tinte** (`graphite-ink` / `night-ink`): Fließtext, Überschriften, Labels.
- **Verblasste Tinte** (`faded-ink` / `night-faded-ink`): Untertitel, Leertexte, graue Zeile, Fußzeile, Einheitenzeichen.

### Named Rules
**Die Ein-Signal-Regel.** Gefülltes Orange steht pro Ansicht nur auf der Hauptaktion bzw. der aktiven Ansicht. Alles andere Orange ist Linie oder Schrift in gebranntem Orange.

**Die Doppelbuchführungs-Regel.** Jede Farbe existiert als Paar für Hell und Dunkel. Die Werte stehen dreifach in `src/styles.css` (Hell, System-Dunkel, manuell Dunkel) und müssen zusammen geändert werden; Akzent und Hintergrund zusätzlich in `scripts/brand.ts` und `index.html`, geprüft von `scripts/brand.test.ts`.

**Die Eskalations-Regel.** Die vier Stufen des Verdicts werden nur über die Kantenfarbe gezeigt (Stahl → Ocker → Orange → Rot). Die Textfarbe bleibt immer Graphit; Farbe ist hier Zusatz, die Aussage steht im Text.

## Typography

**Display Font:** keine eigene; Überschriften nutzen die Systemschrift
**Body Font:** `system-ui` (mit -apple-system, Segoe UI, Roboto, sans-serif)

**Character:** Die Schrift des Geräts, ohne Ladezeit und ohne Eigenwillen, wie der Drucker an der Kasse. Ausdruck kommt aus Gewicht (600/700), nicht aus der Schriftart.

### Hierarchy
- **Headline** (700, 1.6rem, 1.2): nur der App-Name „Lohnt es?“ im Kopf.
- **Verdict** (700, 1.25rem, 1.5): die Überschrift des Urteils im Ergebniskasten, das lauteste Textelement der App.
- **Title** (700, 1.2rem, 1.2): Kartenüberschriften („Rechner“, „Gehaltsdaten“, „Datenschutz“). Eine dritte Stufe (h3, 1rem) gibt es für Unterabschnitte.
- **Body** (400, 1rem, 1.5): Fließtext, Kommentare, Eingaben.
- **Label** (600, 1rem): Feldbeschriftungen, Legenden, Buttons, Segmente, Werte in der Zusammenfassung.
- **Small** (400, 0.875rem): Feldfehler (0.9rem), Hinweise in der Feiertagsliste.
- **Meta** (400, 0.75rem): Fußzeile mit Version und Spruch, zentriert, verblasste Tinte.

### Named Rules
**Die Kassendrucker-Regel.** Kein Webfont, kein Schriftmix. Hierarchie entsteht nur über Größe und Gewicht innerhalb der Systemschrift.

## Layout

Eine einzige zentrierte Spalte, `max-width: 40rem`, `padding: 1rem` am Rand. Kein Grid, keine Breakpoints: dasselbe Layout läuft von 320px bis Desktop, nur die Zeilen umbrechen.

- **Kopf:** App-Name und Untertitel links, Darstellungs-Umschalter rechts (`flex-wrap`, am Handy rutscht der Umschalter unter den Titel).
- **Navigation:** zwei Buttons nebeneinander („Rechner“, „Einstellungen“), Abstand 0.75rem.
- **Inhalt:** Karten untereinander, Abstand 1rem. Felder innerhalb einer Karte ebenfalls 1rem auseinander, Label 0.25rem über dem Feld.
- **Fußzeile:** 2rem Abstand nach oben, zentriert, klein.

Rhythmus: 0.25 / 0.5 / 0.75 / 1 / 2rem. Neue Abstände sollen aus dieser Reihe kommen.

## Elevation & Depth

Völlig flach. Es gibt keinen einzigen `box-shadow`. Tiefe entsteht durch Tonstufen: Papiergrau (Seite) → Belegweiß (Karte) → Durchschlag (Ergebniskasten), jeweils mit 1px Haarlinie. Textfelder gehen den umgekehrten Weg und nehmen das Papiergrau der Seite auf, sie wirken dadurch eingelassen.

### Named Rules
**Die Thermopapier-Regel.** Keine Schatten, keine Verläufe, keine Unschärfe. Was hervorgehoben werden soll, bekommt eine andere Tonstufe oder eine Linie.

## Shapes

Leicht abgerundete Rechtecke, zwei Radien: 0.5rem für alles Bedienbare (Buttons, Felder, Chips, Segmente, Ergebniskasten) und 0.75rem für Karten. Rahmen sind immer 1px; die einzige dicke Linie ist die 6px-Kante links am Verdict. Segment-Umschalter sind ein zusammenhängender Block, nur die äußeren Ecken sind gerundet, innen stoßen die Rahmen aneinander (`margin-left: -1px`). Der Fokus ist ein 3px-Ring in gebranntem Orange mit 2px Abstand, bei allen Elementen gleich.

## Components

Robust und direkt: klare Kanten, kräftige Beschriftung, große Touch-Ziele, keine Schatten.

### Buttons
- **Shape:** leicht gerundet (0.5rem), 1px Rahmen in derselben Farbe wie die Fläche bzw. Schrift.
- **Primary:** Signalorange gefüllt, Graphit-Schrift in 600, Innenabstand 0.6rem × 1rem. Wird auch für die aktive Ansicht in der Navigation verwendet (mit `aria-current="page"`).
- **Secondary:** transparent, Schrift und Rahmen in gebranntem Orange. Inaktive Ansicht in der Navigation.
- **Danger:** transparent, Schrift und Rahmen in Belegrot. Nur „Alle gespeicherten Daten löschen“, mit Bestätigungsdialog.
- **Hover / Focus:** kein eigener Hover-Zustand; Fokus über den gemeinsamen 3px-Ring. Deaktiviert: 50 % Deckkraft.

### Chips
- **Style:** Wochentag-Chips (Mo–So) als versteckte Checkboxen mit sichtbarem Kästchen, mindestens 2.6rem breit, 1px Stahlrand, Abstand 0.4rem, umbrechend.
- **State:** gewählt = Anthrazit gefüllt, Rahmen in Graphit, helle Schrift; nicht gewählt = transparent.

### Cards / Containers
- **Corner Style:** 0.75rem.
- **Background:** Belegweiß bzw. `night-surface`.
- **Shadow Strategy:** keine (siehe Elevation & Depth).
- **Border:** 1px Haarlinie.
- **Internal Padding:** 1rem.

### Inputs / Fields
- **Style:** volle Breite, 1px Stahlrand, Papiergrau-Hintergrund, 0.5rem Radius, Innenabstand 0.6rem × 0.7rem, Schrift erbt die Systemschrift. Selects sehen gleich aus.
- **Einheit:** Das „€“ sitzt rechts im Feld (verblasste Tinte, klickdurchlässig), das Feld bekommt dafür 2.2rem Innenabstand rechts.
- **Focus:** 3px-Ring in gebranntem Orange.
- **Error:** Rahmen in Belegrot (`aria-invalid="true"`), Fehlertext darunter in 0.9rem Belegrot.
- **Slider:** native Range mit `accent-color` gebranntes Orange, Wert steht im Label („Monatsgehälter pro Jahr: 12“).

### Navigation
- **Segment-Umschalter:** Darstellung (System/Hell/Dunkel) und Eingabeart (Monats-/Jahresnetto) als Radio-Gruppen in einem Block; gewählt = Anthrazit. Die Legende ist nur für Screenreader sichtbar. Die Variante `wide` füllt die ganze Breite.
- **Ansichtswechsel:** zwei Buttons (Primary = aktiv, Secondary = inaktiv), siehe Buttons.

### Verdict-Kasten (Signature Component)
Der Ergebniskasten unter der Betragseingabe ist der einzige laute Moment der App. Durchschlag-Hintergrund, 1px Haarlinie, 0.5rem Radius, 0.75rem Innenabstand, `aria-live="polite"`. Drei Inhalte:
- **Leer:** ein zufälliger Leertext in verblasster Tinte.
- **Hinweis:** ein Fehlertext in Belegrot.
- **Verdict:** Überschrift in Verdict-Typo, Kommentar in Body, ab Stufe 3 die graue Zeile. Links eine 6px-Kante, deren Farbe mit der Stufe eskaliert: Stahl (1), Ocker (2), Signalorange (3), Belegrot (4).

## Do's and Don'ts

### Do:
- **Do** jede neue Farbe als Paar für Hell und Dunkel anlegen und in allen drei Blöcken von `src/styles.css` pflegen.
- **Do** Orange als Text oder Linie immer in gebranntem Orange (`burnt-orange`) setzen; gefülltes Signalorange trägt Graphit-Schrift.
- **Do** Auswahlzustände (Segmente, Chips) in Anthrazit zeigen, nicht in Orange.
- **Do** neue Bereiche als Karte mit 1rem Innenabstand, 0.75rem Radius und Haarlinie bauen.
- **Do** den gemeinsamen Fokusring (3px gebranntes Orange, 2px Abstand) auf jedem bedienbaren Element sicherstellen.
- **Do** Kontrast nach WCAG 2.2 AA in beiden Themes prüfen.

### Don't:
- **Don't** Schatten, Verläufe oder Unschärfe einführen; Tiefe kommt aus Tonstufen.
- **Don't** einen Webfont oder eine zweite Schriftfamilie laden.
- **Don't** Orange flächig für etwas anderes als die Hauptaktion bzw. die aktive Ansicht verwenden.
- **Don't** die Eskalation des Verdicts über Textfarbe zeigen; die Textfarbe bleibt Graphit, nur die Kante wechselt.
- **Don't** Ocker für Text verwenden.
- **Don't** die Spalte über 40rem verbreitern oder ein mehrspaltiges Layout einführen, ohne dass es eine neue Entscheidung dazu gibt.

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
  night-selected: "#3a4447"
  night-faded-ink: "#a3abad"
  night-signal-orange: "#ff7a2e"
  night-burnt-orange: "#ff9a5c"
  night-red: "#ff8a80"
  night-ochre: "#f2c94c"
typography:
  headline:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.2
  verdict-1:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  verdict-2:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  verdict-3:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  verdict-4:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "2.125rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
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
  view-tab:
    backgroundColor: "transparent"
    textColor: "{colors.graphite-ink}"
    height: "2.75rem"
  view-tab-current:
    backgroundColor: "{colors.anthracite}"
    textColor: "{colors.on-anthracite}"
    height: "2.75rem"
  segmented-option:
    backgroundColor: "transparent"
    textColor: "{colors.graphite-ink}"
    padding: "0 0.5rem"
    height: "2.75rem"
  segmented-option-selected:
    backgroundColor: "{colors.anthracite}"
    textColor: "{colors.on-anthracite}"
    padding: "0 0.5rem"
    height: "2.75rem"
  day-chip:
    backgroundColor: "transparent"
    textColor: "{colors.graphite-ink}"
    rounded: "{rounded.control}"
    height: "2.75rem"
  day-chip-selected:
    backgroundColor: "{colors.anthracite}"
    textColor: "{colors.on-anthracite}"
    rounded: "{rounded.control}"
    height: "2.75rem"
  card:
    backgroundColor: "{colors.receipt-white}"
    textColor: "{colors.graphite-ink}"
    rounded: "{rounded.card}"
    padding: "1rem"
  verdict:
    backgroundColor: "transparent"
    textColor: "{colors.graphite-ink}"
    typography: "{typography.verdict-1}"
    padding: "1rem 0 0"
---

# Design System: Lohnt es?

## Overview

**Creative North Star: „Der Kassenzettel“**

„Lohnt es?“ sieht aus wie ein Beleg: graues Papier, Graphit-Tinte, sauber gesetzte Zeilen, nichts Überflüssiges. Die Oberfläche ist absichtlich nüchtern, damit genau eine Stelle laut werden darf: das Urteil. Der Kassenzettel rechnet ehrlich und unaufgeregt, der Kommentar darunter stichelt. Diese Spannung zwischen trockener Zahl und frechem Satz ist der Charakter der App.

Das Urteil wird wie die Summe auf einem Beleg unter eine Abrisslinie gedruckt und ist die größte Schrift der App; der Kopf mit App-Name ist bewusst klein. Die Dichte ist die einer schmalen Spalte (höchstens 40rem), die am Handy wie am Desktop gleich gelesen wird: von oben nach unten, eine Karte nach der anderen. Es gibt keine Bilder, keine Illustrationen, keine Schatten und keine Webfonts; Tiefe entsteht nur durch Tonstufen und feine Linien. Farbe ist Signal, nicht Dekoration.

Die Palette ist ein Ausgangspunkt (abgeleitet aus einem persönlichen Brand-System: Graphit, Orange für die Hauptaktion, Anthrazit für Auswahl) und darf für „Lohnt es?“ weiterentwickelt werden. Der Kassenzettel-Gedanke ist die Konstante, nicht die einzelnen Hex-Werte.

**Key Characteristics:**
- Graphit auf hellem Papiergrau, im Dunkelmodus helle Tinte auf fast schwarzem Grund
- Orange ist das einzige warme Signal; Anthrazit markiert Auswahl
- Systemschrift, kräftige Labels (600), kein Webfont
- Flach: Linien und Tonstufen statt Schatten
- Ein einziger lauter Moment: das Verdict unter der Abrisslinie, größer und schärfer mit jeder Stufe

## Colors

Kühles Graphit und Papiergrau tragen alles, ein Signalorange und eine vierstufige Eskalationskante sorgen für die wenigen warmen Momente.

### Primary
- **Signalorange** (`signal-orange`, dunkel `night-signal-orange`): gefüllter Button für eine echte Aktion, App-Symbol, `theme-color` der installierten App, Abrisslinie des Verdicts auf Stufe 3. Beschriftung darauf in Graphit (`on-signal-orange`), nie in Weiß.
- **Gebranntes Orange** (`burnt-orange`, dunkel `night-burnt-orange`): die textfähige Variante des Orange: Fokusring, Slider-Füllung. Immer dann, wenn Orange als Text oder Linie auf hellem Grund lesbar sein muss.

### Secondary
- **Anthrazit** (`anthracite`, dunkel `night-selected`): gewählter Zustand im Ansichtswechsel, in Segment-Umschaltern (Darstellung, Monats-/Jahresnetto) und Wochentag-Chips. Text darauf in `on-anthracite`. Im Dunkelmodus keine Umkehrung in helle Tinte (die wäre heller als das Urteil), sondern eine dunkle, klar abgesetzte Fläche in `night-selected` (#3a4447, zwischen `night-tint` und `night-border`) mit 2px Rand und Schrift in `night-ink`. Der helle Rand unterscheidet Gewählt von Nicht-gewählt (1px Stahlrand) auf einen Blick; Schrift auf der Fläche 8.8:1, Rand gegen die Karte 13:1.

### Tertiary
- **Belegrot** (`receipt-red`, dunkel `night-red`): Fehlertexte, ungültige Felder, der Lösch-Button und die Abrisslinie des Verdicts auf Stufe 4.
- **Warnocker** (`warning-ochre`, dunkel `night-ochre`): nur die Abrisslinie des Verdicts auf Stufe 2. Nie für Text (zu wenig Kontrast).

### Neutral
- **Papiergrau** (`paper-grey` / `night-paper`): Seitenhintergrund, auch Hintergrund der Textfelder (das Feld „sinkt“ in die Karte).
- **Belegweiß** (`receipt-white` / `night-surface`): Karten.
- **Durchschlag** (`carbon-tint` / `night-tint`): Reserve-Tonstufe eine Stufe dunkler als die Karte; derzeit ungenutzt.
- **Haarlinie** (`hairline` / `night-hairline`): Kartenrahmen, Trennlinie vor der Zusammenfassung.
- **Stahlrand** (`steel-border` / `night-border`): Rahmen von Eingabefeldern, Segmenten, Ansichtswechsel und Chips; Abrisslinie des Verdicts im Leerzustand und auf Stufe 1.
- **Graphit-Tinte** (`graphite-ink` / `night-ink`): Fließtext, Überschriften, Labels.
- **Verblasste Tinte** (`faded-ink` / `night-faded-ink`): Untertitel, Leertexte, graue Zeile, Fußzeile, Einheitenzeichen.

### Named Rules
**Die Ein-Signal-Regel.** Gefülltes Orange steht nur auf einer echten Aktion, nie auf einer Auswahl oder Navigation (die ist Anthrazit). Alles andere Orange ist Linie oder Schrift in gebranntem Orange.

**Die Doppelbuchführungs-Regel.** Jede Farbe existiert als Paar für Hell und Dunkel. Die Werte stehen dreifach in `src/styles.css` (Hell, System-Dunkel, manuell Dunkel) und müssen zusammen geändert werden; Akzent und Hintergrund zusätzlich in `scripts/brand.ts` und `index.html`, geprüft von `scripts/brand.test.ts`.

**Die Eskalations-Regel.** Die vier Stufen des Verdicts steigern sich über Schriftgröße und Abrisslinie: Die Überschrift wächst (1.375 → 1.625 → 1.875 → 2.125rem), die Linie wird dicker und wärmer (1px gestrichelt Stahl → 2px Ocker → 3px Orange → 4px durchgezogen Rot). Die Textfarbe bleibt immer Graphit; Farbe ist Zusatz, die Aussage steht im Text.

## Typography

**Display Font:** keine eigene; Überschriften nutzen die Systemschrift
**Body Font:** `system-ui` (mit -apple-system, Segoe UI, Roboto, sans-serif)

**Character:** Die Schrift des Geräts, ohne Ladezeit und ohne Eigenwillen, wie der Drucker an der Kasse. Ausdruck kommt aus Gewicht (600/700), nicht aus der Schriftart.

### Hierarchy
- **Verdict** (700, 1.375–2.125rem je Stufe, 1.15, leicht negative Laufweite, `text-wrap: balance`): die Überschrift des Urteils, das lauteste Textelement der App, schon ab Stufe 1 größer als alles andere. Zahl und Einheit sind bis zu zwei Ziffern durch ein geschütztes Leerzeichen verbunden („4 Stunden“ bricht nie um); ab drei Ziffern darf die Einheit in die nächste Zeile („2.066 / Arbeitstage“), sonst läuft die Überschrift bei 320px über. Als letzte Sicherung bricht `overflow-wrap: break-word` eine zu lange Zahl. Fließtext (`p`) setzt `text-wrap: pretty`, damit kein Wort allein in der letzten Zeile steht.
- **Headline** (700, 1.25rem, 1.2): nur der App-Name „Lohnt es?“ im Kopf, daneben bzw. darunter der Untertitel in Small.
- **Title** (700, 1.2rem, 1.2): Kartenüberschriften („Rechner“, „Gehaltsdaten“, „Datenschutz“). Eine dritte Stufe (h3, 1rem) gibt es für Unterabschnitte.
- **Body** (400, 1rem, 1.5): Fließtext, Kommentare, Eingaben.
- **Label** (600, 1rem): Feldbeschriftungen, Legenden, Buttons, Segmente, Werte in der Zusammenfassung (die Summe dort 1.125rem).
- **Small** (400, 0.875rem): Untertitel, graue Zeile des Verdicts (mit `tabular-nums`), Feldfehler (0.9rem), Hinweise in der Feiertagsliste.
- **Meta** (400, 0.75rem): Versionszeile der Fußzeile (Version, Commit-Link, GitHub-Logo), zentriert, verblasste Tinte. Die Zeile darunter mit „Vibecoded with ♥ by …“ und dem Spruch steht in Small (0.875rem), weil der Spruch der letzte Eindruck der App ist.

### Named Rules
**Die Kassendrucker-Regel.** Kein Webfont, kein Schriftmix. Hierarchie entsteht nur über Größe und Gewicht innerhalb der Systemschrift.

**Die Summen-Regel.** Nichts auf dem Bildschirm ist größer als das Verdict. Wer eine neue Überschrift einführt, bleibt unter 1.375rem.

## Layout

Eine einzige zentrierte Spalte, `max-width: 40rem`, `padding: 1rem` am Rand. Kein Grid, keine Breakpoints: dasselbe Layout läuft von 320px bis Desktop, nur die Zeilen umbrechen.

- **Kopf:** App-Name und Untertitel klein in einer Zeile (am Handy bricht der Untertitel darunter um). Keine Bedienelemente im Kopf; die Darstellung sitzt in den Einstellungen.
- **Navigation:** Ansichtswechsel als ein zusammenhängender Block über die volle Breite, 2.75rem hoch.
- **Inhalt:** Karten untereinander, Abstand 1rem. Im Rechner nur eine Karte: Betragsfeld, darunter das Verdict. Die Einstellungen zeigen Gehaltsdaten, Darstellung und Datenschutz. Felder innerhalb einer Karte ebenfalls 1rem auseinander, Label 0.25rem über dem Feld.
- **Fußzeile:** 2rem Abstand nach oben, zentriert, klein.

Rhythmus: 0.25 / 0.5 / 0.75 / 1 / 2rem. Neue Abstände sollen aus dieser Reihe kommen.

## Elevation & Depth

Völlig flach. Es gibt keinen einzigen `box-shadow`. Tiefe entsteht durch Tonstufen: Papiergrau (Seite) → Belegweiß (Karte), mit 1px Haarlinie. Innerhalb einer Karte wird nicht weiter verschachtelt; das Verdict trennt sich durch die Abrisslinie, nicht durch einen eigenen Kasten. Textfelder gehen den umgekehrten Weg und nehmen das Papiergrau der Seite auf, sie wirken dadurch eingelassen.

### Named Rules
**Die Thermopapier-Regel.** Keine Schatten, keine Verläufe, keine Unschärfe. Was hervorgehoben werden soll, bekommt eine andere Tonstufe oder eine Linie.

## Shapes

Leicht abgerundete Rechtecke, zwei Radien: 0.5rem für alles Bedienbare (Buttons, Felder, Chips, Segmente, Ansichtswechsel) und 0.75rem für Karten. Rahmen sind immer 1px (Ausnahme: der 2px-Rand gewählter Elemente im Dunkelmodus); die einzige dickere Linie ist die Abrisslinie über dem Verdict (gestrichelt, 1–4px, volle Breite). Segment-Umschalter und Ansichtswechsel sind ein zusammenhängender Block, nur die äußeren Ecken sind gerundet, innen stoßen die Rahmen aneinander (`margin-left: -1px`). Der Fokus ist ein 3px-Ring in gebranntem Orange mit 2px Abstand, bei allen Elementen gleich.

## Components

Robust und direkt: klare Kanten, kräftige Beschriftung, große Touch-Ziele, keine Schatten.

### Buttons
- **Shape:** leicht gerundet (0.5rem), 1px Rahmen in derselben Farbe wie die Fläche bzw. Schrift.
- **Primary:** Signalorange gefüllt, Graphit-Schrift in 600, Innenabstand 0.6rem × 1rem. Für echte Aktionen; derzeit nur „Passt. Zum Rechner“ am Ende der Gehaltsdaten, sobald sie gültig sind (volle Breite, 2.75rem hoch). Im Erststart steht er zusätzlich direkt unter dem Netto, zusammen mit dem Stundenlohn („Macht … netto pro Stunde.“ im Stil `label`, 1rem, 600) und dem Hinweis auf die vorausgefüllten Felder, oben und unten durch Haarlinien abgesetzt, ohne eigene Fläche. Danach hat das Betragsfeld den Fokus.
- **Danger:** transparent, Schrift und Rahmen in Belegrot. Nur „Alle gespeicherten Daten löschen“. Ohne Bestätigungsdialog: Der Knopf löscht sofort, danach steht etwa 10 Sekunden lang an seiner Stelle „Alles gelöscht.“ (Statusmeldung) mit einem normalen Knopf „Rückgängig“; nach dem Löschen hat „Rückgängig“ den Fokus; die Frist pausiert, solange es den Tastaturfokus hat (`:focus-visible`), bei Maus und Touch läuft sie weiter.
- **Text-Link** (`.text-link`): Buttons mitten im Text, die nur in eine andere Ansicht führen („Gehaltsdaten ändern“ unter dem Ergebnis, „Mehr zum Datenschutz“ in der Fußzeile). Ohne Fläche und Rahmen, in der Textfarbe der Umgebung, unterstrichen mit 2px Abstand, beim Überfahren in voller Textfarbe; die Zeile darum ist `small` (0.875rem). 0.6rem Innenabstand oben und unten (mit gleich großem negativem Außenabstand) machen die Tippfläche daumengroß, ohne die Zeile zu verschieben. Kein Orange: es ist Navigation, keine Aktion. Einzige Ausnahme: „Änderungen zurücksetzen“ in der Statuszeile unter den Gehaltsdaten (nach „Schon gespeichert.“) führt nirgends hin, sondern ist eine ruhige, umkehrbare Aktion in einer Statuszeile; als Text-Link bleibt es neben der Meldung leise und konkurriert nicht mit „Passt. Zum Rechner“.
- **Hover / Focus:** kein eigener Hover-Zustand; Fokus über den gemeinsamen 3px-Ring. Deaktiviert: 50 % Deckkraft. Text-Links haben als einzige einen Hover (volle Textfarbe).

### Chips
- **Style:** Wochentag-Chips (Mo–So) als versteckte Checkboxen mit sichtbarem Kästchen, immer eine Reihe aus sieben gleich breiten Spalten (Grid, Abstand 0.4rem), 2.75rem hoch, 1px Stahlrand. So steht nie ein Tag allein in einer zweiten Zeile.
- **State:** gewählt = Anthrazit gefüllt, Rahmen in Graphit, helle Schrift (dunkel: `night-selected` mit 2px Rand und Schrift in `night-ink`); nicht gewählt = transparent.

### Cards / Containers
- **Corner Style:** 0.75rem.
- **Background:** Belegweiß bzw. `night-surface`.
- **Shadow Strategy:** keine (siehe Elevation & Depth).
- **Border:** 1px Haarlinie.
- **Internal Padding:** 1rem.

### Inputs / Fields
- **Style:** volle Breite, 1px Stahlrand, Papiergrau-Hintergrund, 0.5rem Radius, Innenabstand 0.6rem × 0.7rem, Schrift erbt die Systemschrift. Selects sehen gleich aus.
- **Einheit:** Das „€“ sitzt rechts im Feld (verblasste Tinte, klickdurchlässig), das Feld bekommt dafür 2.2rem Innenabstand rechts.
- **Focus:** 3px-Ring in gebranntem Orange. Das Betragsfeld markiert beim Antippen seinen Inhalt, damit der nächste Preis den letzten ersetzt (wer per Tab kommt und tippt, behält den Cursor).
- **Error:** Rahmen in Belegrot (`aria-invalid="true"`), Fehlertext darunter in 0.9rem Belegrot.
- **Slider:** native Range mit `accent-color` gebranntes Orange, Wert steht im Label („Monatsgehälter pro Jahr: 12“).

### Navigation
- **Segment-Umschalter:** Darstellung (System/Hell/Dunkel) und Eingabeart (Monats-/Jahresnetto) als Radio-Gruppen in einem Block; gewählt = Anthrazit. Die Legende ist nur für Screenreader sichtbar. Beide sind `wide` und füllen die ganze Breite; jede Option 2.75rem hoch, 0.5rem Innenabstand seitlich, damit „Monatsnetto | Jahresnetto“ auch bei 320px in einer Reihe bleibt.
- **Ansichtswechsel:** zwei Buttons („Rechner“, „Einstellungen“) als ein Block über die volle Breite, 2.75rem hoch; die aktuelle Ansicht in Anthrazit mit `aria-current="page"`, die andere transparent mit Stahlrand. Kein Orange: Navigation ist Auswahl, keine Aktion.

### Zusammenfassung (Kassenbon)
„So wird gerechnet“ in den Gehaltsdaten ist gesetzt wie ein Kassenbon, ohne eigenen Kasten und ohne neue Farbe. Eine Beschreibungsliste, jedes Paar aus Begriff und Wert in einer Zeile: Bezeichnung links in Body, Wert rechtsbündig in Label (600) mit `tabular-nums`, nie umbrochen; dazwischen eine gepunktete Führungslinie (2px gepunktet Stahl, mindestens 0.75rem lang). Die Führungslinie ist ein leeres Pseudo-Element, kein Zeichen im Text: Screenreader hören nur Begriff und Wert. Eine lange Bezeichnung bricht um, Führungslinie und Wert stehen dann auf ihrer letzten Zeile. Vor dem Netto-Stundenlohn liegt eine volle Summenlinie im Stil der Abrisslinie (1px gestrichelt Stahl, ohne Eskalationsfarbe); er steht darunter als Summe, Bezeichnung in Label-Gewicht, Betrag etwas größer (1.125rem). Die Feiertagsliste bleibt darunter aufklappbar.

### Verdict (Signature Component)
Das Urteil unter der Betragseingabe ist der einzige laute Moment der App. Kein eigener Kasten: Es steht in der Rechner-Karte unter einer Abrisslinie über die volle Breite, 1.5rem unter dem Betragsfeld, damit dessen Fokusring der Linie nicht zu nahe kommt. Selbst keine Live-Region: Screenreader hören das Ergebnis über eine versteckte Statuszeile (`#calc-announce`), die erst 700 ms nach dem letzten Tastendruck nachzieht, bei „Fertig“ sofort. Drei Inhalte:
- **Leer:** 1px gestrichelte Linie in Stahl, darunter ein zufälliger Leertext in verblasster Tinte.
- **Hinweis:** gleiche Linie, darunter ein Fehlertext in Belegrot.
- **Verdict:** Überschrift in Verdict-Typo der jeweiligen Stufe, Kommentar in Body, darunter in jeder Stufe die graue Zeile (nur der erkannte Betrag) in Small mit `tabular-nums`. Die Abrisslinie eskaliert mit: 1px gestrichelt Stahl (1), 2px gestrichelt Ocker (2), 3px gestrichelt Signalorange (3), 4px durchgezogen Belegrot (4).

## Do's and Don'ts

### Do:
- **Do** jede neue Farbe als Paar für Hell und Dunkel anlegen und in allen drei Blöcken von `src/styles.css` pflegen.
- **Do** Orange als Text oder Linie immer in gebranntem Orange (`burnt-orange`) setzen; gefülltes Signalorange trägt Graphit-Schrift.
- **Do** Auswahlzustände (Ansichtswechsel, Segmente, Chips) in Anthrazit zeigen, im Dunkelmodus als dunkle Fläche (`night-selected`) mit 2px hellem Rand und heller Schrift, nie in Orange und nie heller als das Urteil.
- **Do** neue Bereiche als Karte mit 1rem Innenabstand, 0.75rem Radius und Haarlinie bauen.
- **Do** den gemeinsamen Fokusring (3px gebranntes Orange, 2px Abstand) auf jedem bedienbaren Element sicherstellen.
- **Do** Kontrast nach WCAG 2.2 AA in beiden Themes prüfen.

### Don't:
- **Don't** Schatten, Verläufe oder Unschärfe einführen; Tiefe kommt aus Tonstufen.
- **Don't** einen Webfont oder eine zweite Schriftfamilie laden.
- **Don't** Orange flächig für Navigation oder Auswahl verwenden; gefülltes Orange ist nur für echte Aktionen.
- **Don't** die Eskalation des Verdicts über Textfarbe zeigen; die Textfarbe bleibt Graphit, es wachsen Schrift und Abrisslinie.
- **Don't** farbige Balken an einer Seite eines abgerundeten Kastens setzen; Linien laufen über die volle Breite.
- **Don't** Kästen in Karten verschachteln; innerhalb einer Karte trennen Linien, nicht Flächen.
- **Don't** Bedienelemente in den Kopf setzen; er trägt nur Name und Untertitel.
- **Don't** Ocker für Text verwenden.
- **Don't** die Spalte über 40rem verbreitern oder ein mehrspaltiges Layout einführen, ohne dass es eine neue Entscheidung dazu gibt.

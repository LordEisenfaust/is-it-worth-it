# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Spontankäufer am Handy: Menschen in Deutschland, die gerade etwas im Warenkorb haben (oder im Laden vor dem Regal stehen) und vor dem Kauf kurz nachrechnen wollen, wie lange sie dafür arbeiten müssen. Die Nutzung ist kurz und fällt mitten in eine Kaufentscheidung: App öffnen, Preis eintippen, Urteil lesen, weiter. Die Gehaltsdaten werden einmal eingerichtet und danach nur selten angefasst.

## Product Purpose

„Lohnt es?“ (Untertitel: „Der Rechner, den dein Warenkorb hasst.“) rechnet einen Eurobetrag in die eigene Arbeitszeit um, z. B. 600 € → „4 Arbeitstage und 2 Stunden“, und kommentiert das Ergebnis. Erfolg heißt: Der Moment zwischen „will ich haben“ und „kaufen“ bekommt einen spürbaren Gegenwert, und die Person entscheidet bewusster, ob es das wert ist.

## Positioning

Der freche Ton ist der Kern. Ein gewöhnlicher Stundenlohn-Rechner liefert eine Zahl; „Lohnt es?“ liefert ein Urteil, das mit dem Betrag schärfer wird (Stufe 1 „Gönn dir.“ bis Stufe 4 „Ernsthaft?“). Die App darf sticheln, bleibt dabei aber auf der Seite der Nutzerin bzw. des Nutzers: sie hält einen Spiegel hin, sie verbietet nichts.

## Operating Context

- Meist am Smartphone, eine Hand, wenig Zeit, oft unterwegs oder in einer Shopping-App nebenher.
- Erster Start: Einstellungen (Gehaltsdaten) öffnen sich automatisch, bis die Daten gültig sind; danach startet die App im Rechner. Bis zum ersten Wechsel in den Rechner zeigen die Einstellungen nur, was dorthin führt: der Weg zum Rechner steht direkt unter dem Netto, Darstellung und „Alle Daten löschen“ erscheinen erst danach.
- Wird per Link geteilt (WhatsApp, Signal & Co.), die Link-Vorschau mit Bild, Titel und Untertitel ist Teil des ersten Eindrucks.
- Als PWA installierbar und nach dem ersten Besuch offline nutzbar.

## Capabilities and Constraints

- Zwei Ansichten: **Rechner** und **Einstellungen** (Gehaltsdaten). Dazu Darstellung (System/Hell/Dunkel), Datenschutz-Hinweis mit „Alle gespeicherten Daten löschen“, Fußzeile mit Version, Commit-Hash, GitHub-Logo und zufälligem Spruch.
- Gehaltsdaten: Jahres- oder Monatsnetto (12–16 Monatsgehälter), Wochenstunden, frei wählbare Arbeitstage Mo–So, Urlaubstage, Bundesland für Feiertage (alle 16, fest eingebaute Tabelle, Osterformel).
- Ergebnis immer in höchstens zwei ganzen Einheiten (Minuten; Stunden und Minuten; Arbeitstage und Stunden). Ab Stufe 3 zusätzlich die graue Zeile mit Betrag und genauer Zeit. Unter dem Ergebnis steht immer der Netto-Stundenlohn, mit dem gerechnet wird, samt Link zu den Gehaltsdaten.
- Kein Backend, kein Login, kein Tracking; Speicherung nur in localStorage (Präfix `iiwi:`).
- React + Vite + TypeScript, statisches Build (`base: "./"`), live unter https://lohnt.es (GitHub Pages).
- Oberfläche nur Deutsch; alle sichtbaren Texte ausschließlich im Textkatalog `src/i18n/de.ts`.
- Begriffe nach `GLOSSARY.md` (Betrag, Verdict, Stufe, Entwurf, Gehaltsdaten, Arbeitstage pro Jahr …).

## Brand Commitments

- Name „Lohnt es?“ und Untertitel „Der Rechner, den dein Warenkorb hasst.“; Name und Domain-Endung bilden zusammen den Titel (lohnt.es).
- Ton: frech, umgangssprachlich, duzend; steigert sich mit dem Betrag (Vorschlag C in `docs/ausgabe-varianten.md`).
- Fußzeile „Vibecoded with ♥️ by Claude Opus 5.5 – <Spruch>“, Sprüche setzen das Präfix mit Claude als Satzsubjekt fort (`docs/footer-sprueche.md`).
- Bestehende Assets: Sanduhr-Symbol (`scripts/icons/hourglass.svg.tpl`), Markenfarben in `scripts/brand.ts` (gespiegelt in `src/styles.css` und `index.html`, per Test synchron gehalten), App-Icons und `og-image.png` in `public/`.

## Evidence on Hand

- Echte Texte: der komplette Textkatalog `src/i18n/de.ts` inklusive Leertexte, Verdicts und Fußzeilen-Sprüche.
- Keine Nutzerzahlen, Testimonials oder Presse. Nichts davon erfinden.

## Product Principles

1. **Urteil vor Zahl.** Das Ergebnis ist ein Kommentar mit Haltung, die genaue Zahl ist Beiwerk.
2. **Sekunden, nicht Minuten.** Vom Öffnen bis zum Urteil: eine Eingabe, kein Absenden, kein Umweg.
3. **Frech, aber fair.** Sticheln ja, beschämen nein; die Rechnung selbst ist ehrlich und nachvollziehbar („So wird gerechnet“).
4. **Deins bleibt deins.** Gehaltsdaten verlassen nie den Browser, und das wird in der Oberfläche auch gesagt.

## Accessibility & Inclusion

Ziel ist WCAG 2.2 AA für alle künftigen Änderungen, in hellem und dunklem Theme: Labels an allen Formularfeldern, ausreichender Kontrast, vollständige Tastaturbedienung, Touch-Ziele fürs Handy.

# Glossar

Begriffe der App „Lohnt es?“ und wie sie im Code heißen. Code ist Englisch, die Oberfläche Deutsch.

## Gehaltsdaten

Alles, was in der Ansicht „Einstellungen“ eingegeben wird: Netto (Monats- oder Jahresnetto, bei Monatsnetto mit Anzahl der Monatsgehälter), Wochenstunden, Arbeitstage, Urlaubstage und Bundesland.

- **Entwurf** (`SettingsDraft`): die Gehaltsdaten, wie das Formular sie hält. Textfelder bleiben Strings, damit halb getippte Eingaben nicht verloren gehen. Wird so in localStorage gespeichert.
- **Gehaltsdaten** (`Settings`): der validierte Entwurf mit Zahlen. Nur intern im Einstellungs-Modul.
- **Auswertung der Gehaltsdaten** (`evaluateSettings(draft, year)` → `SettingsOutcome`): die einzige Stelle, die entscheidet, ob die Gehaltsdaten nutzbar sind. Ergebnis ist entweder `{ ok: true, info }` mit dem Netto-Stundenlohn und der Zusammenfassung (`WageInfo`) oder `{ ok: false, errors }` mit Feldfehlern (`FieldError`, mit Quellen). Feldfehler sind der einzige Fehlerkanal; „kein Arbeitstag übrig“ ist ein Feldfehler an den Urlaubstagen.
- **Feldfehler** (`FieldError`): Text plus **Quellen** (`sources`), die Eingaben, aus denen der Fehler entsteht. Meist nur das eigene Feld; „zu viele/zu wenige Stunden pro Tag“ (an den Wochenstunden) hat die Quellen Wochenstunden und Arbeitstage, „kein Arbeitstag übrig“ (an den Urlaubstagen) Arbeitstage, Urlaubstage und Bundesland.
- **Sichtbare Feldfehler** (`visibleErrors(outcome, touched)` → `VisibleErrors`): Ein Feldfehler ist sichtbar, sobald eine seiner Quellen **berührt** ist. Berührbare Eingaben (`SettingsInput`) sind die Fehlerfelder und das Bundesland; Textfelder gelten beim Verlassen als berührt, Arbeitstage und Bundesland bei der Änderung. Start mit eigenen Daten = alles berührt, „Alle Daten löschen“ = nichts berührt. Die berührten Eingaben gehören zum App-Zustand (`AppState`); das Formular zeigt nur an. Gewollt: Ist eine Quelle schon berührt, erscheint der Fehler auch beim Tippen in einem anderen Textfeld sofort, nicht erst beim Verlassen.
- _Vermeiden_: „Settings“ für den Entwurf; „Lohnberechnung“ als eigener Schritt neben der Validierung; „touched“ als eigener Zustand im Formular; Querregeln („diese Änderung betrifft auch jenes Feld“) außerhalb von `evaluateSettings`.

## Arbeitstage

Zwei Bedeutungen, im Code getrennt benannt:

- **Arbeitstage** (`workdays`): die gewählten Wochentage, 0 = Sonntag … 6 = Samstag. Anzahl pro Woche: `workdaysPerWeek`.
- **Arbeitstage pro Jahr** (`workingDaysPerYear`): gewählte Wochentage im Jahr − Feiertage auf gewählten Arbeitstagen − Urlaubstage.

## Netto-Stundenlohn

`hourlyWage`: Jahresnetto / (Arbeitstage pro Jahr × Stunden pro Arbeitstag). Stunden pro Arbeitstag (`hoursPerDay`) = Wochenstunden / Arbeitstage pro Woche. Sie liegen zwischen 1 und 24; außerhalb davon sind die Gehaltsdaten nicht nutzbar.

Fallen zwei Feiertage auf denselben Tag, zählt dieser Tag nur einmal.

## Ergebnis

Was der Ergebniskasten im Rechner zu einem eingegebenen **Betrag** zeigt.

- **Auswertung des Betrags** (`evaluateAmount(amountText, outcome)` → `AmountResult`): die einzige Stelle, die entscheidet, was im Kasten steht. Ergebnis ist eins von drei:
  - `empty`: noch kein Betrag; der Rechner zeigt einen zufälligen Leertext.
  - `hint`: ein Hinweis mit `cause` – `"settings"`, wenn die Gehaltsdaten nicht nutzbar sind (hat Vorrang), sonst `"amount"`, wenn der Betrag ungültig ist.
  - `verdict`: das Verdict.
- **Verdict** mit **Stufe** (`VerdictLevel`) 1–4: 1 = unter einer Stunde, 2 = unter einem Arbeitstag, 3 = unter einer Arbeitswoche, 4 = eine Woche oder mehr. Der Ton steigert sich mit der Stufe („Vorschlag C“ in `docs/ausgabe-varianten.md`). Jedes Verdict hat Überschrift (`headline`) und Kommentar (`comment`).
- **Anteil am Arbeitsjahr**: Kommentar der Stufe 4, die Arbeitszeit für den Betrag geteilt durch Arbeitstage pro Jahr × Stunden pro Arbeitstag, in ganzen Prozent („19 % deines Arbeitsjahres“); ab 100 % ein eigener Satz.
- **Graue Zeile** (`greyLine`): unter jedem Verdict der Betrag, wie die App ihn verstanden hat, z. B. „1.599,00 €“ (so fällt auf, wenn „1,599“ als 1,60 € gelesen wurde). Die Zeit steht nur in der Überschrift.

## Gespeicherte Daten

Was die App im Browser behält (`Preferences` in `src/lib/preferences.ts`): den **Entwurf** der Gehaltsdaten und die **Darstellung** (`ThemeChoice`: System, hell, dunkel). Nur in localStorage, Schlüssel mit dem Präfix `iiwi:`.

- **Laden** (`loadPreferences`): gesäubert; unbrauchbare Felder fallen auf Standardwerte zurück, Reste des früheren Verlaufs werden entfernt.
- **Speichern** (`savePreferences`): Standardwerte werden nicht gespeichert, ihr Schlüssel wird entfernt. „Standard“ ist fachlich gemeint: Der Entwurf zählt auch mit anders sortierten Arbeitstagen als Standard (`isDefaultDraft`).
- **Alle Daten löschen** (`resetPreferences`): entfernt alle Schlüssel mit `iiwi:`, lässt fremde stehen und liefert frische Standardwerte, die dann nicht zurückgeschrieben werden.
- **Darstellung anwenden** (`applyTheme` in `src/lib/theme.ts`): eine manuelle Darstellung als `data-theme` an `<html>`; bei „System“ wird das Attribut entfernt, dann entscheidet das Betriebssystem.
- **Startskript**: das Inline-Skript in `index.html`, das eine gespeicherte manuelle Darstellung schon vor dem ersten Zeichnen setzt, damit nichts flackert. Es ist eine bewusste Kopie von Schlüssel und Regel; `src/lib/theme.test.ts` prüft es gegen `loadPreferences` und `applyTheme`.

## App-Zustand

Was die App hält, solange sie offen ist (`AppState` in `src/lib/appState.ts`): den **Entwurf**, die **Darstellung**, die **Ansicht** (`View`: Rechner oder Einstellungen), die berührten Eingaben, ob der **Erststart** läuft und ob gerade **zurückgesetzt** wurde (`reverted`). Die Auswertung der Gehaltsdaten und die sichtbaren Feldfehler gehören nicht dazu; `App.tsx` berechnet sie bei jedem Rendern daraus.

- **Start** (`initAppState(preferences, year)`): aus den gespeicherten Daten. Die Ansicht ist „Einstellungen“, solange die Gehaltsdaten nicht nutzbar sind, sonst „Rechner“. Bei eigenen Daten (nicht die Standardwerte, `isDefaultDraft`) ist alles berührt.
- **Übergänge** (`appReducer`): Entwurf ändern, Eingabe berühren, Darstellung wählen, Ansicht wechseln, Änderungen zurücksetzen (`revertDraft`), Alles löschen (`deleteAll`), Löschen rückgängig (`undoDelete`), Frist abgelaufen (`expireUndo`). Ein Tipp auf die schon gezeigte Ansicht ist kein Wechsel und ändert nichts. „Alles löschen“ gehört zu „Alle Daten löschen“: `App.tsx` leert vorher den Speicher mit `resetPreferences` und gibt dessen frische Standardwerte mit; nichts ist mehr berührt, die Ansicht bleibt, der Erststart beginnt neu.
- **Stand beim Betreten** (`entryDraft`): der Entwurf beim Wechsel in die Einstellungen (nicht im Erststart; ein erneuter Tipp auf „Einstellungen“ ändert ihn nicht). Der Wechsel in den Rechner verwirft ihn, der neue Stand gilt dann als bestätigt. **Änderungen zurücksetzen** stellt den Entwurf auf diesen Stand zurück; ob es etwas zurückzusetzen gibt (`canRevert`), wird abgeleitet: der Entwurf weicht vom Stand ab, Reihenfolge der Wochentage egal (`sameDraft`). Gespeichert wird wie immer automatisch. Danach meldet die Statuszeile „zurückgesetzt“ (`reverted`), bis zur nächsten Bearbeitung, Berührung, Wahl der Darstellung, zum Ansichtswechsel oder Löschen.
- **Löschstand** (`deleted`): was „Alles löschen“ entfernt hat (Entwurf, Darstellung, berührte Eingaben, Stand beim Betreten), nur im Arbeitsspeicher der offenen Seite; der Speicher ist sofort leer. **Löschen rückgängig** stellt ihn her und beendet den Erststart, gespeichert wird dann wieder automatisch. Ablauf der Frist (etwa 10 Sekunden, pausiert, solange „Rückgängig“ per Tastatur den Fokus hat), jede Bearbeitung des Entwurfs, Wahl der Darstellung und jeder Ansichtswechsel verwerfen ihn (`canUndoDelete` wird falsch); dann ist das Löschen endgültig.
- **Erststart** (`firstStart`): von einem Start ohne nutzbare Gehaltsdaten (oder „Alle Daten löschen“) bis zum ersten Wechsel in den Rechner, egal ob per Button oder Navigation. Solange er läuft, steht der Weg zum Rechner direkt unter dem Netto, Darstellung und Löschen-Button fehlen.
- _Vermeiden_: „Session“ (klingt nach Login, den die App nicht hat).

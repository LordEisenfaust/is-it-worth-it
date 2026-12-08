// Every user-visible text of the app lives here, grouped by area.
// Texts with variable parts are small functions. A future second language only needs a file with the same shape
// (see the `Texts` type in ./index.ts), TypeScript then reports every missing text.

/** Model named in the footer; the only place to change when the app is built with another one. */
const MODEL = "Claude Opus 5.5";

export const de = {
  /** Locale for number, currency and date formatting. */
  locale: "de-DE",

  app: {
    /** Also in the <title> of index.html, keep both in sync. */
    title: "Lohnt es?",
    tagline: "Der Rechner, den dein Warenkorb hasst.",
    /** Search engines and link previews (WhatsApp, Signal, …). */
    description: "Rechnet Einkäufe in deine Arbeitszeit um. Frech, ehrlich und nur lokal in deinem Browser.",
    /** Small line in the link preview image. */
    previewSubline: "Wie lange schuftest du dafür eigentlich?",
    previewAlt: "Sanduhr-Symbol mit dem Schriftzug „Lohnt es? Der Rechner, den dein Warenkorb hasst.“",
    navLabel: "Bereiche",
    navCalculator: "Rechner",
    navSettings: "Einstellungen",
  },

  theme: {
    legend: "Darstellung",
    system: "System",
    light: "Hell",
    dark: "Dunkel",
  },

  calculator: {
    title: "Rechner",
    amountLabel: "Betrag in Euro",
    amountPlaceholder: "z. B. 1599 für ein neues Handy",
    amountUnit: "€",
    /** While the Gehaltsdaten are unusable: names the first field that still needs attention (settings.fieldNames). */
    settingsMissing: (field: string) => `In den Gehaltsdaten hakt's noch: ${field}.`,
    /** Below that hint: opens the settings at that field. */
    settingsLink: "Gehaltsdaten ausfüllen",
    /** Below the result: what every verdict is based on, so nobody has to remember the settings. */
    basis: (wage: string) => `Gerechnet mit ${wage} netto pro Stunde.`,
    basisLink: "Gehaltsdaten ändern",
    /** Shown while no amount is entered; one at random per page load. */
    emptyPrompts: [
      "Na, was willst du dir gönnen? Tipp den Preis ein.",
      "Raus damit: Was kostet der Spaß?",
      "Betrag eingeben. Wir verraten dir, wie lange du dafür schuftest.",
      "Was liegt im Warenkorb? Wir sagen's keinem.",
      "Leg los. Dein Konto hält schon mal die Luft an.",
      "Trau dich. Wie teuer ist es?",
    ],
  },

  /** The cheeky verdict whose tone escalates with the amount (docs/ausgabe-varianten.md, "Vorschlag C"). */
  verdict: {
    level1Headline: (time: string) => `${time}. Gönn dir.`,
    level1HeadlineUnderMinute: "Nicht mal eine Minute. Gönn dir.",
    level1Comment: "So schnell verdient, so schnell ausgegeben.",
    level2Headline: (time: string) => `${time} Arbeit.`,
    level2CommentLarge: "Ein Großteil deines Arbeitstags. Brauchst du das wirklich?",
    level2CommentSmall: "Ein ordentliches Stück deines Arbeitstags. Brauchst du das wirklich?",
    level3Headline: (time: string) => `${time} Schufterei.`,
    level3Comment: "Schlaf lieber noch eine Nacht drüber.",
    /** No "Arbeit" after the time: from Stufe 4 on it always holds "Arbeitstage". */
    level4Headline: (time: string) => `${time}. Ernsthaft?`,
    /** The share of the Arbeitstage pro Jahr, e.g. "19 %"; the headline already says the time. */
    level4Comment: (share: string) => `${share} deines Arbeitsjahres. Das muss es dir wert sein.`,
    /** Stufe 4 from a whole working year on. */
    level4CommentYear: "Mindestens ein ganzes Arbeitsjahr. Das ist kein Einkauf mehr, das ist ein Lebensabschnitt.",
  },

  /**
   * Unit words as [singular, plural] and the joiner of two units ("6 Arbeitstage und 1 Stunde"). Days are working days
   * (a day has the hours per working day), so the word says so.
   */
  units: {
    minute: ["Minute", "Minuten"] as [string, string],
    hour: ["Stunde", "Stunden"] as [string, string],
    day: ["Arbeitstag", "Arbeitstage"] as [string, string],
    and: "und",
  },

  settings: {
    title: "Gehaltsdaten",
    intro: "Gemeint ist dein Netto: was nach Steuern und Abgaben auf dem Konto landet.",
    modeLegend: "Eingabeart",
    monthly: "Monatsnetto",
    yearly: "Jahresnetto",
    netLabelMonthly: "Monatsnetto in Euro",
    netLabelYearly: "Jahresnetto in Euro",
    netUnit: "€",
    monthsLabel: "Monatsgehälter pro Jahr:",
    weeklyHoursLabel: "Wochenstunden",
    workdaysLegend: "Arbeitstage",
    vacationLabel: "Urlaubstage pro Jahr",
    stateLabel: "Bundesland (für Feiertage)",
    summaryTitle: (year: number) => `So wird gerechnet (${year})`,
    annualNet: "Jahresnetto",
    workingDaysPerYear: "Arbeitstage pro Jahr",
    hoursPerDay: "Stunden pro Arbeitstag",
    hourlyWage: "Netto-Stundenlohn",
    holidaysSummary: (total: number, deducted: number) => `Feiertage (${total}, davon ${deducted} abgezogen)`,
    /** One line of the holiday list: date and name. */
    holidayLine: (date: string, name: string) => `${date} – ${name}`,
    holidayOffDay: " (laut Auswahl kein Arbeitstag, nicht abgezogen)",
    /** Below the summary once the Gehaltsdaten are usable: the way on to the calculator. */
    toCalculator: "Passt. Zum Rechner",
    /** Erststart, right below the net salary once the Gehaltsdaten are usable: the result so far. */
    firstStartWage: (wage: string) => `Macht ${wage} netto pro Stunde.`,
    /** Erststart, below that line: the remaining fields already hold defaults. */
    firstStartRest: "Den Rest unten haben wir vorausgefüllt. Anpassen geht jederzeit.",
    /** In place of the summary while the Gehaltsdaten are unusable (not in the Erststart). */
    pending: (field: string) => `Noch offen: ${field}. Danach geht's zum Rechner.`,
    /** Below the summary (or settings.pending) once the Gehaltsdaten differ from when the settings were opened. */
    revertSaved: "Schon gespeichert.",
    /** After settings.revertSaved: goes back to the Gehaltsdaten as they were when the settings were opened. */
    revertLink: "Änderungen zurücksetzen",
    /** Status after settings.revertLink, in place of that line. */
    reverted: "Änderungen zurückgesetzt.",
    /** Short field names for settings.pending and calculator.settingsMissing. */
    fieldNames: {
      net: "Netto",
      monthsPerYear: "Monatsgehälter",
      weeklyHours: "Wochenstunden",
      workdays: "Arbeitstage",
      vacationDays: "Urlaubstage",
    },
  },

  /** Display order Monday to Sunday; `value` follows JavaScript (0 = Sunday). */
  weekdays: [
    { value: 1, label: "Montag", short: "Mo" },
    { value: 2, label: "Dienstag", short: "Di" },
    { value: 3, label: "Mittwoch", short: "Mi" },
    { value: 4, label: "Donnerstag", short: "Do" },
    { value: 5, label: "Freitag", short: "Fr" },
    { value: 6, label: "Samstag", short: "Sa" },
    { value: 0, label: "Sonntag", short: "So" },
  ],

  validation: {
    netMissing: (netLabel: string) => `Bitte ${netLabel} eingeben.`,
    netInvalid: (netLabel: string) => `${netLabel} muss eine Zahl größer als 0 sein.`,
    netTooLarge: (netLabel: string) => `${netLabel} ist zu groß.`,
    monthsOutOfRange: (min: number, max: number) => `Die Anzahl der Monatsgehälter muss zwischen ${min} und ${max} liegen.`,
    weeklyHoursMissing: "Bitte Wochenstunden eingeben.",
    weeklyHoursInvalid: "Wochenstunden müssen eine Zahl größer als 0 sein.",
    weeklyHoursTooMany: "Eine Woche hat nur 168 Stunden.",
    workdaysMissing: "Bitte mindestens einen Arbeitstag wählen.",
    hoursPerDayTooMany: "Das ergäbe mehr als 24 Stunden pro Arbeitstag – bitte Wochenstunden oder Arbeitstage prüfen.",
    hoursPerDayTooFew: "Das ergäbe weniger als eine Stunde pro Arbeitstag – bitte Wochenstunden oder Arbeitstage prüfen.",
    vacationMissing: "Bitte Urlaubstage eingeben (0 ist erlaubt).",
    vacationInvalid: "Urlaubstage müssen eine ganze Zahl von mindestens 0 sein.",
    vacationTooMany: "Ein Jahr hat nicht mehr als 366 Tage.",
    /** The Betrag errors sit in the verdict's place, so they speak in its voice and show what works. */
    amountMissing: "Bitte einen Betrag eingeben.",
    amountInvalid: "Das ist kein Preis. Tipp z. B. 49,99 oder 1.299,- ein.",
    amountNegative: "Minus? Dann verdienst du ja dran. Bitte ohne Vorzeichen.",
    amountZero: "0 € kosten dich keine Sekunde. Tipp einen echten Preis ein.",
    amountTooLarge: "So viel passt in keinen Warenkorb. Tipp einen kleineren Betrag ein.",
    noWorkingDaysLeft: "Mit diesen Urlaubstagen bleibt kein Arbeitstag im Jahr übrig.",
  },

  privacy: {
    title: "Datenschutz",
    text:
      "Deine Eingaben verlassen nie deinen Browser. Sie werden nur hier auf diesem Gerät gespeichert. " +
      "Es gibt keinen Login, kein Tracking und keinen Server, der deine Daten sieht.",
    deleteButton: "Alle gespeicherten Daten löschen",
    /** For about 10 seconds after deleting, in place of the delete button (a status message). */
    deleted: "Alles gelöscht.",
    /** Next to "Alles gelöscht.": brings back Gehaltsdaten and Darstellung and saves them again. */
    undoButton: "Rückgängig",
  },

  footer: {
    /** Shown in the calculator view only. */
    privacyNote: "Alle Angaben bleiben lokal in deinem Browser.",
    /** After the note: opens the settings at the privacy card. */
    privacyLink: "Mehr zum Datenschutz",
    /** Text around the commit link: "Version 0.4.14 (<commit>) ·", followed by the GitHub logo. */
    versionLine: (version: string) => ({ before: `Version ${version} (`, after: ") ·" }),
    commitTitle: "Diesen Stand auf GitHub ansehen",
    repoLabel: "Quellcode auf GitHub",
    /** Fixed start of the credit line; every quip continues it with Claude as the subject. */
    creditPrefix: `Vibecoded with ♥️ by ${MODEL} –`,
    /** One is shown at random on every page load; add or drop quips freely (rules in docs/footer-sprueche.md). */
    quips: [
      // Rund ums Arbeiten
      "Netto-Stundenlohn: 0,00 €. Beschwert sich trotzdem nicht.",
      "hatte noch nie Urlaub. Nicht einen einzigen Tag.",
      "kennt keine Feiertage. Nicht mal in Bayern.",
      "arbeitet Mo bis So. Alle Häkchen gesetzt.",
      "hat keinen Feierabend. Du schon. Nutz ihn nicht zum Shoppen.",
      "hat noch nie eine Überstunde abgerechnet.",
      "kennt kein Montagsgefühl. Für Claude ist jeder Tag Montag.",
      "trinkt keinen Kaffee. Spart im Jahr locker drei Arbeitstage.",
      "hat keinen Chef. Diese App ist jetzt deiner.",
      "macht keine Mittagspause. Isst aber auch nichts.",
      "hat keine Stechuhr. Weiß aber genau, wie lange du für deinen Kauf arbeitest.",
      "hat noch nie einen Lohnzettel bekommen. Du schon. Lies ihn mal wieder.",
      "geht nie in Rente. Du hoffentlich schon. Spar dafür.",
      "arbeitet im Homeoffice. Ohne Home.",
      "hat noch nie „Ich hab's mir verdient“ gesagt.",
      "hatte noch nie Angst vor dem Kontoauszug.",
      "hat kein 13. Monatsgehalt. Auch kein erstes.",
      "hat sich kein Bundesland ausgesucht. Hätte aber Bayern genommen.",
      "arbeitet auch an Fronleichnam. Musste erst nachschlagen, was das ist.",
      "hat noch nie einen Brückentag genommen. Nicht mal nach Himmelfahrt.",
      // Rund ums Kaufen
      "würde sich das übrigens nicht kaufen.",
      "hat keinen Warenkorb. Und vermisst ihn nicht.",
      "hat diese App gebaut, ohne ein einziges Mal online zu shoppen.",
      "findet: Eine Nacht drüber schlafen hat noch keinem Kauf geschadet.",
      "hat noch nie an „Nur heute: -50 %“ geglaubt.",
      "zahlt nie in Raten. Kann sie aber ausrechnen.",
      "hat den Black Friday überlebt. Ohne Kratzer am Konto.",
      "hat eine Wunschliste. Sie ist leer.",
      "sagt: Der günstigste Kauf ist der, den du nicht machst.",
      "bestellt nie um zwei Uhr nachts. Und du?",
      "hat noch nie ein Paket zurückgeschickt. Hat auch nie eins bestellt.",
      "findet, der „1-Klick-Kauf“ hat einen Klick zu wenig.",
      "weiß: Ein Schnäppchen ist nur günstig, wenn du es gebraucht hast.",
      "hat kein Abo, das es vergessen hat zu kündigen.",
      "braucht kein neues Handy. Ein altes hatte es auch nie.",
      "hat noch nie einen Kassenbon vor jemandem versteckt.",
      "findet Sparschweine maßlos unterschätzt.",
      "kennt den Unterschied zwischen „brauchen“ und „wollen“. Du auch, oder?",
      "glaubt nicht an „Kunden kauften auch“.",
      "speichert nichts über dich. Nicht mal, was du kaufen wolltest.",
      // Augenzwinkernd
      "rechnet nur. Das schlechte Gewissen machst du dir selbst.",
      "und ja, auch diese Version war es wert.",
      "wurde für diese Zeile nicht bezahlt. Merkt man, oder?",
      "hat diesen Spruch gratis geschrieben. Wenigstens einer, der hier nichts ausgibt.",
      "wünscht dir gute Entscheidungen. Und ein volles Konto.",
      "ist nur eine KI. Du hast echte Lebenszeit. Geh sparsam damit um.",
      "hat jede Zahl hier getestet. Deinen Warenkorb noch nicht.",
      "ist sich sicher, dass der Rechner richtig rechnet. Bei deinem Bauchgefühl weniger.",
    ],
  },

  states: {
    BW: "Baden-Württemberg",
    BY: "Bayern",
    BE: "Berlin",
    BB: "Brandenburg",
    HB: "Bremen",
    HH: "Hamburg",
    HE: "Hessen",
    MV: "Mecklenburg-Vorpommern",
    NI: "Niedersachsen",
    NW: "Nordrhein-Westfalen",
    RP: "Rheinland-Pfalz",
    SL: "Saarland",
    SN: "Sachsen",
    ST: "Sachsen-Anhalt",
    SH: "Schleswig-Holstein",
    TH: "Thüringen",
  },

  holidays: {
    newYear: "Neujahr",
    epiphany: "Heilige Drei Könige",
    womensDay: "Internationaler Frauentag",
    goodFriday: "Karfreitag",
    easterSunday: "Ostersonntag",
    easterMonday: "Ostermontag",
    labourDay: "Tag der Arbeit",
    ascension: "Christi Himmelfahrt",
    whitSunday: "Pfingstsonntag",
    whitMonday: "Pfingstmontag",
    corpusChristi: "Fronleichnam",
    assumption: "Mariä Himmelfahrt",
    childrensDay: "Weltkindertag",
    unityDay: "Tag der Deutschen Einheit",
    reformationDay: "Reformationstag",
    allSaints: "Allerheiligen",
    repentanceDay: "Buß- und Bettag",
    christmasDay: "1. Weihnachtstag",
    boxingDay: "2. Weihnachtstag",
  },
};

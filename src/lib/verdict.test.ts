import { describe, expect, it } from "vitest";
import { t } from "../i18n";
import { defaultDraft, evaluateSettings, type SettingsOutcome } from "./settings";
import { evaluateAmount, spokenResult } from "./verdict";

/**
 * Gehaltsdaten with 10 € per hour, 8 h per working day and 200 Arbeitstage pro Jahr, so an amount is hours × 10 and a
 * working year 16.000 €. Only hourlyWage, hoursPerDay, workdaysPerWeek and workingDaysPerYear matter for the result.
 */
function usable(workdaysPerWeek = 5): SettingsOutcome {
  return {
    ok: true,
    info: {
      year: 2026,
      annualNet: 0,
      workingDaysPerYear: 200,
      hoursPerDay: 8,
      workdaysPerWeek,
      hourlyWage: 10,
      holidaysOnWorkdays: [],
      allHolidays: [],
    },
  };
}

/** The verdict for an amount at 10 € per hour, Mo–Fr unless given. */
function verdict(amountText: string, workdaysPerWeek = 5) {
  const result = evaluateAmount(amountText, usable(workdaysPerWeek));
  if (result.kind !== "verdict") throw new Error(`expected a verdict, got ${JSON.stringify(result)}`);
  return result;
}

describe("evaluateAmount – leerer Kasten und Hinweise", () => {
  it("zeigt ohne Betrag einen leeren Kasten", () => {
    expect(evaluateAmount("", usable())).toEqual({ kind: "empty" });
    expect(evaluateAmount("   ", usable())).toEqual({ kind: "empty" });
  });

  it("verlangt zuerst nutzbare Gehaltsdaten, auch wenn schon ein Betrag dasteht", () => {
    const unusable: SettingsOutcome = { ok: false, errors: { net: { text: "fehlt", sources: ["net"] } } };
    const settingsHint = { kind: "hint", text: "In den Gehaltsdaten hakt's noch: Netto.", cause: "settings", field: "net" };
    expect(evaluateAmount("", unusable)).toEqual(settingsHint);
    expect(evaluateAmount("600", unusable)).toEqual(settingsHint);
    expect(evaluateAmount("abc", unusable)).toEqual(settingsHint);
  });

  it("nennt im Hinweis das erste Feld in der Reihenfolge des Formulars", () => {
    const unusable: SettingsOutcome = {
      ok: false,
      errors: {
        vacationDays: { text: "zu viele", sources: ["vacationDays"] },
        weeklyHours: { text: "fehlt", sources: ["weeklyHours"] },
      },
    };
    expect(evaluateAmount("600", unusable)).toEqual({
      kind: "hint",
      text: "In den Gehaltsdaten hakt's noch: Wochenstunden.",
      cause: "settings",
      field: "weeklyHours",
    });
  });

  it("meldet einen ungültigen Betrag am Betrag", () => {
    expect(evaluateAmount("abc", usable())).toEqual({
      kind: "hint",
      text: t.validation.amountInvalid,
      cause: "amount",
    });
    expect(evaluateAmount("0", usable())).toEqual({ kind: "hint", text: t.validation.amountZero, cause: "amount" });
  });
});

describe("evaluateAmount – Verdict", () => {
  it("Stufe 1: unter einer Stunde gelassen, ohne graue Zeile", () => {
    expect(evaluateAmount("7,50", usable())).toEqual({
      kind: "verdict",
      level: 1,
      headline: "45\u00a0Minuten. Gönn dir.",
      comment: "So schnell verdient, so schnell ausgegeben.",
      greyLine: null,
    });
    // 0,17 € ≈ 1 Minute, 0,01 € ≈ 4 Sekunden.
    expect(verdict("0,17").headline).toBe("1\u00a0Minute. Gönn dir.");
    expect(verdict("0,01").headline).toBe("Nicht mal eine Minute. Gönn dir.");
  });

  it("Stufe 2: unter einem Arbeitstag nachdenklich, in Stunden und Minuten, ohne graue Zeile", () => {
    expect(verdict("59")).toEqual({
      kind: "verdict",
      level: 2,
      headline: "5\u00a0Stunden und 54\u00a0Minuten Arbeit.",
      comment: "Ein Großteil deines Arbeitstags. Brauchst du das wirklich?",
      greyLine: null,
    });
    expect(verdict("20").comment).toBe("Ein ordentliches Stück deines Arbeitstags. Brauchst du das wirklich?");
    expect(verdict("10").headline).toBe("1\u00a0Stunde Arbeit.");
  });

  it("Stufe 2: der Kommentar richtet sich nach den Stunden der Überschrift", () => {
    // 39,99 € = 3,999 h, gezeigt als "4\u00a0Stunden" – die Hälfte eines 8-Stunden-Tags.
    expect(verdict("39,99").headline).toBe("4\u00a0Stunden Arbeit.");
    expect(verdict("39,99").comment).toBe(verdict("40").comment);
    expect(verdict("40").comment).toBe(t.verdict.level2CommentLarge);
    expect(verdict("39,90").comment).toBe(t.verdict.level2CommentSmall);
  });

  it("Grenze Stufe 2/3 liegt bei einem gerundeten Arbeitstag", () => {
    expect(verdict("79,90")).toMatchObject({ level: 2, headline: "7\u00a0Stunden und 59\u00a0Minuten Arbeit." });
    expect(verdict("79,99")).toMatchObject({ level: 3, headline: "1\u00a0Arbeitstag Schufterei." });
  });

  it("Grenze Stufe 3/4 liegt bei einer gerundeten Arbeitswoche", () => {
    expect(verdict("391")).toMatchObject({ level: 3, headline: "4\u00a0Arbeitstage und 7\u00a0Stunden Schufterei." });
    // 39,6 h = 4 Arbeitstage und 7,6 Stunden, gerundet 5 Arbeitstage – also schon eine Woche.
    expect(verdict("396")).toMatchObject({ level: 4, headline: "5\u00a0Arbeitstage. Ernsthaft?" });
  });

  it("die Stufe sinkt nie, wenn der Betrag steigt", () => {
    for (const workdaysPerWeek of [3, 4, 5, 6]) {
      let previous = 0;
      for (let cents = 1; cents <= 200_000; cents += 7) {
        const { level } = verdict((cents / 100).toFixed(2).replace(".", ","), workdaysPerWeek);
        expect(level).toBeGreaterThanOrEqual(previous);
        previous = level;
      }
      expect(previous).toBe(4);
    }
  });

  it("Stufe 3: ab einem Arbeitstag frech, mit grauer Zeile aus Betrag und genauer Arbeitszeit", () => {
    expect(verdict("297")).toEqual({
      kind: "verdict",
      level: 3,
      headline: "3\u00a0Arbeitstage und 6\u00a0Stunden Schufterei.",
      comment: "Schlaf lieber noch eine Nacht drüber.",
      greyLine: "297,00 € · ≈\u00a029\u00a0Stunden und 42\u00a0Minuten",
    });
    expect(verdict("80").headline).toBe("1\u00a0Arbeitstag Schufterei.");
  });

  it("Stufe 4: ab einer Arbeitswoche mit dem Anteil am Arbeitsjahr", () => {
    expect(verdict("992")).toEqual({
      kind: "verdict",
      level: 4,
      headline: "12\u00a0Arbeitstage und 3\u00a0Stunden. Ernsthaft?",
      // 99,2 h von 1.600 h im Jahr = 6,2 %.
      comment: "6\u00a0% deines Arbeitsjahres. Das muss es dir wert sein.",
      greyLine: "992,00\u00a0€ · ≈\u00a099\u00a0Stunden und 12\u00a0Minuten",
    });
    expect(verdict("6.000").comment).toBe("38\u00a0% deines Arbeitsjahres. Das muss es dir wert sein.");
  });

  it("Stufe 4: der Anteil sagt nie 0 % oder 100 %, ab einem Jahr kommt ein eigener Satz", () => {
    // 1 Arbeitswoche (400 €) bei 2.000 Arbeitstagen im Jahr wären 0,25 %.
    const longYear = usable();
    if (longYear.ok) longYear.info.workingDaysPerYear = 2000;
    expect(evaluateAmount("400", longYear)).toMatchObject({
      comment: "1\u00a0% deines Arbeitsjahres. Das muss es dir wert sein.",
    });
    expect(verdict("15.990").comment).toBe("99\u00a0% deines Arbeitsjahres. Das muss es dir wert sein.");
    expect(verdict("16.000").comment).toBe(t.verdict.level4CommentYear);
    expect(verdict("50.000").comment).toBe(t.verdict.level4CommentYear);
  });

  it("richtet die Wochengrenze nach den gewählten Arbeitstagen", () => {
    expect(verdict("320").level).toBe(3);
    expect(verdict("320", 4).level).toBe(4);
  });
});

describe("evaluateAmount mit echten Gehaltsdaten", () => {
  /** NRW 2026, Mo–Fr, 40 h, 30 Urlaubstage, 2.500 € Monatsnetto × 12: 30.000 € / (223 Arbeitstage × 8 h). */
  const nrw = evaluateSettings({ ...defaultDraft, net: "2.500" }, 2026);

  it("rechnet den Stundenlohn aus den Gehaltsdaten", () => {
    expect(nrw.ok && nrw.info.hourlyWage).toBeCloseTo(30000 / 1784, 9);
  });

  it("600 € sind gut vier Arbeitstage", () => {
    // 600 € / 16,816… €/h = 35,68 h = 2141 Minuten = 4 Arbeitstage (1920 Min.) und 221 Minuten ≈ 4 Stunden.
    expect(evaluateAmount("600", nrw)).toEqual({
      kind: "verdict",
      level: 3,
      headline: "4\u00a0Arbeitstage und 4\u00a0Stunden Schufterei.",
      comment: t.verdict.level3Comment,
      greyLine: "600,00 € · ≈\u00a035\u00a0Stunden und 41\u00a0Minuten",
    });
  });

  it("ein Monatsnetto ist ein Zwölftel des Arbeitsjahres", () => {
    // 2.500 € = 148,67 h = 18 Arbeitstage und 4,67 h ≈ 5 Stunden; 2.500 € von 30.000 € = 8,3 %.
    expect(evaluateAmount("2.500", nrw)).toMatchObject({
      level: 4,
      headline: "18\u00a0Arbeitstage und 5\u00a0Stunden. Ernsthaft?",
      comment: t.verdict.level4Comment("8\u00a0%"),
    });
  });
});

describe("spokenResult", () => {
  it("liest das Urteil mit allen Zeilen vor, den Hinweis allein und beim leeren Feld nichts", () => {
    const level4 = verdict("2000");
    expect(spokenResult(level4)).toBe(`${level4.headline} ${level4.comment} ${level4.greyLine}`);
    const level1 = verdict("5");
    expect(level1.greyLine).toBeNull();
    expect(spokenResult(level1)).toBe(`${level1.headline} ${level1.comment}`);
    expect(spokenResult(evaluateAmount("abc", usable()))).toBe(t.validation.amountInvalid);
    expect(spokenResult(evaluateAmount("", usable()))).toBe("");
  });
});

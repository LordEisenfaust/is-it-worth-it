import { describe, expect, it } from "vitest";
import { formatHolidayDate, formatHoursMinutes, formatHoursPerDay, formatWeeksDays, splitWorkTime } from "./format";

describe("splitWorkTime (8 h pro Tag)", () => {
  const text = (hours: number) => splitWorkTime(hours, 8)?.text;

  it("zeigt nur Minuten unter einer Stunde", () => {
    expect(splitWorkTime(0.75, 8)).toEqual({ unit: "minutes", text: "45\u00a0Minuten", days: 0 });
    expect(text(1 / 60)).toBe("1\u00a0Minute");
    expect(text(0)).toBe("0\u00a0Minuten");
  });

  it("zerlegt Stunden in Stunden und Minuten", () => {
    expect(splitWorkTime(3.8, 8)).toEqual({ unit: "hours", text: "3\u00a0Stunden und 48\u00a0Minuten", days: 0 });
    expect(text(1)).toBe("1\u00a0Stunde");
    expect(text(2.5)).toBe("2\u00a0Stunden und 30\u00a0Minuten");
    expect(text(1 + 1 / 60)).toBe("1\u00a0Stunde und 1\u00a0Minute");
  });

  it("zerlegt Arbeitstage in Tage und Stunden", () => {
    expect(splitWorkTime(6.1 * 8, 8)).toEqual({ unit: "days", text: "6\u00a0Arbeitstage und 1\u00a0Stunde", days: 6 });
    expect(text(8)).toBe("1\u00a0Arbeitstag");
    expect(text(29.7)).toBe("3\u00a0Arbeitstage und 6\u00a0Stunden");
    expect(text(10)).toBe("1\u00a0Arbeitstag und 2\u00a0Stunden");
  });

  it("überträgt Rundungen in die nächstgrößere Einheit", () => {
    expect(text(59.6 / 60)).toBe("1\u00a0Stunde");
    expect(text(31.9)).toBe("4\u00a0Arbeitstage");
    expect(splitWorkTime(31.9, 8)?.days).toBe(4);
  });

  it("kommt mit krummen Stunden pro Tag zurecht (38,5 h an 5 Tagen)", () => {
    expect(splitWorkTime(7.6, 7.7)?.text).toBe("7\u00a0Stunden und 36\u00a0Minuten");
    expect(splitWorkTime(7.7 * 3 + 2, 7.7)?.text).toBe("3\u00a0Arbeitstage und 2\u00a0Stunden");
  });

  it("liefert null bei ungültigen Werten", () => {
    expect(splitWorkTime(NaN, 8)).toBeNull();
    expect(splitWorkTime(-1, 8)).toBeNull();
    expect(splitWorkTime(5, 0)).toBeNull();
  });
});

describe("formatHoursMinutes", () => {
  it("zeigt Stunden und Minuten", () => {
    expect(formatHoursMinutes(29.7)).toBe("29\u00a0Stunden und 42\u00a0Minuten");
    expect(formatHoursMinutes(40)).toBe("40\u00a0Stunden");
    expect(formatHoursMinutes(0.5)).toBe("30\u00a0Minuten");
  });
});

describe("formatWeeksDays", () => {
  it("zeigt Wochen und Tage", () => {
    expect(formatWeeksDays(12.4, 5)).toBe("2\u00a0Arbeitswochen und 2\u00a0Arbeitstage");
    expect(formatWeeksDays(5, 5)).toBe("1\u00a0Arbeitswoche");
    expect(formatWeeksDays(6, 5)).toBe("1\u00a0Arbeitswoche und 1\u00a0Arbeitstag");
    expect(formatWeeksDays(9.6, 5)).toBe("2\u00a0Arbeitswochen");
    expect(formatWeeksDays(8, 4)).toBe("2\u00a0Arbeitswochen");
  });
});

describe("formatHolidayDate", () => {
  it("zeigt Wochentag kurz, Tag und Monat zweistellig, unabhängig von der Zeitzone", () => {
    expect(formatHolidayDate(new Date(Date.UTC(2026, 9, 3)))).toBe("Sa., 03.10.");
    expect(formatHolidayDate(new Date(Date.UTC(2026, 0, 1)))).toBe("Do., 01.01.");
  });
});

describe("formatHoursPerDay", () => {
  it("zeigt höchstens zwei Nachkommastellen, ganze Werte ohne", () => {
    expect(formatHoursPerDay(8)).toBe("8");
    expect(formatHoursPerDay(7.5)).toBe("7,5");
    expect(formatHoursPerDay(20 / 3)).toBe("6,67");
  });
});

describe("splitWorkTime – Regeln für alle Werte", () => {
  const UNIT_HOURS: Record<string, (hoursPerDay: number) => number> = {
    Minute: () => 1 / 60,
    Minuten: () => 1 / 60,
    Stunde: () => 1,
    Stunden: () => 1,
    Arbeitstag: (hpd) => hpd,
    Arbeitstage: (hpd) => hpd,
  };
  const ORDER = { minutes: 0, hours: 1, days: 2 } as const;

  /** Reads the hours back from a text such as "3\u00a0Arbeitstage und 6\u00a0Stunden". */
  function hoursOf(text: string, hoursPerDay: number): number {
    const parts = [...text.matchAll(/(\d+) (\p{L}+)/gu)];
    expect(parts.length).toBeGreaterThanOrEqual(1);
    expect(parts.length).toBeLessThanOrEqual(2);
    return parts.reduce((sum, [, n, unit]) => sum + Number(n) * UNIT_HOURS[unit](hoursPerDay), 0);
  }

  it.each([1, 20 / 3, 7.7, 8, 9.375, 24])("bei %d h pro Tag: höchstens zwei Einheiten, nah an der echten Zeit, ohne Überlauf", (hoursPerDay) => {
    let previous = { order: 0, days: 0 };
    for (let halfMinutes = 0; halfMinutes <= hoursPerDay * 12 * 120; halfMinutes++) {
      const hours = halfMinutes / 120 + 1e-9 * (halfMinutes % 3);
      const parts = splitWorkTime(hours, hoursPerDay)!;
      // Minutes and hours are exact to the minute, days to the hour.
      const tolerance = parts.unit === "days" ? 0.5 + 1 / 120 : 1 / 120;
      expect(Math.abs(hoursOf(parts.text, hoursPerDay) - hours)).toBeLessThanOrEqual(tolerance + 1e-9);
      // The smaller unit never reaches the bigger one ("60\u00a0Minuten", "8\u00a0Stunden" in an 8-hour day).
      // Number and unit stay together on one line: a no-break space, never a plain one.
      expect(parts.text).not.toMatch(/\d /);
      const [big, rest = 0] = [...parts.text.matchAll(/(\d+) /g)].map(([, n]) => Number(n));
      if (parts.unit === "hours") {
        expect(rest).toBeLessThan(60);
        expect(big + rest / 60).toBeLessThan(hoursPerDay);
      }
      if (parts.unit === "days") expect(rest).toBeLessThan(hoursPerDay);
      if (parts.unit === "minutes") expect(big).toBeLessThan(60);
      // Units and whole days only ever grow with the working time.
      expect(ORDER[parts.unit]).toBeGreaterThanOrEqual(previous.order);
      expect(parts.days).toBeGreaterThanOrEqual(previous.days);
      previous = { order: ORDER[parts.unit], days: parts.days };
    }
  });
});

import { t } from "../i18n";

export type TimeUnit = "minutes" | "hours" | "days";

const number = new Intl.NumberFormat(t.locale, { maximumFractionDigits: 1 });
const euro = new Intl.NumberFormat(t.locale, { style: "currency", currency: "EUR" });

export function formatEuro(value: number): string {
  return euro.format(value);
}

/** Holidays are UTC dates, so they are formatted in UTC to stay on the right day in every time zone. */
const holidayDate = new Intl.DateTimeFormat(t.locale, {
  weekday: "short",
  day: "2-digit",
  month: "2-digit",
  timeZone: "UTC",
});

/** "Sa., 03.10." */
export function formatHolidayDate(date: Date): string {
  return holidayDate.format(date);
}

const twoDecimals = new Intl.NumberFormat(t.locale, { maximumFractionDigits: 2 });

/** Hours per working day in the settings summary: "8", "7,5", "6,67". */
export function formatHoursPerDay(hours: number): string {
  return twoDecimals.format(hours);
}

/** Number and unit with a no-break space, so a line never ends on the bare number ("4 / Stunden"). */
function count(value: number, singular: string, plural: string): string {
  const text = number.format(value);
  return `${text}\u00a0${text === "1" ? singular : plural}`;
}

/** "6 Arbeitstage und 1 Stunde"; the smaller unit is left out when it is zero. */
function pair(big: number, bigWords: [string, string], small: number, smallWords: [string, string]): string {
  const head = count(big, ...bigWords);
  return small === 0 ? head : `${head} ${t.units.and} ${count(small, ...smallWords)}`;
}

const { minute: MINUTE, hour: HOUR, day: DAY, week: WEEK } = t.units;

export interface WorkTimeParts {
  unit: TimeUnit;
  /** At most two units, e.g. "45 Minuten", "3 Stunden und 48 Minuten", "6 Arbeitstage und 1 Stunde". */
  text: string;
  /** Whole working days in the text (0 below one day). */
  days: number;
}

/**
 * Breaks working time into at most two units, picked by size: below one hour minutes,
 * below one working day hours + minutes, otherwise working days + hours.
 * The smaller unit is rounded; a rounding that reaches the next bigger unit carries over.
 */
export function splitWorkTime(hours: number, hoursPerDay: number): WorkTimeParts | null {
  if (!Number.isFinite(hours) || hours < 0 || !(hoursPerDay > 0)) return null;

  const totalMinutes = Math.round(hours * 60);
  if (totalMinutes < 60) return { unit: "minutes", text: count(totalMinutes, ...MINUTE), days: 0 };

  const minutesPerDay = hoursPerDay * 60;
  if (totalMinutes < minutesPerDay) {
    const h = Math.floor(totalMinutes / 60);
    return { unit: "hours", text: pair(h, HOUR, totalMinutes - h * 60, MINUTE), days: 0 };
  }

  let days = Math.floor(totalMinutes / minutesPerDay);
  let restHours = Math.round((totalMinutes - days * minutesPerDay) / 60);
  if (restHours * 60 >= minutesPerDay) {
    days += 1;
    restHours = 0;
  }
  return { unit: "days", text: pair(days, DAY, restHours, HOUR), days };
}

/** "29 Stunden und 42 Minuten" (or just minutes below one hour). */
export function formatHoursMinutes(hours: number): string {
  const totalMinutes = Math.round(hours * 60);
  const h = Math.floor(totalMinutes / 60);
  return h === 0 ? count(totalMinutes, ...MINUTE) : pair(h, HOUR, totalMinutes - h * 60, MINUTE);
}

/** "2 Arbeitswochen und 2 Arbeitstage" for working days, with a week of `workdaysPerWeek` days. */
export function formatWeeksDays(days: number, workdaysPerWeek: number): string {
  let weeks = Math.floor(days / workdaysPerWeek);
  let restDays = Math.round(days - weeks * workdaysPerWeek);
  if (restDays >= workdaysPerWeek) {
    weeks += 1;
    restDays = 0;
  }
  return pair(weeks, WEEK, restDays, DAY);
}

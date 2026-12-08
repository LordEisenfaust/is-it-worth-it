import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { de as t } from "../src/i18n/de";
import { REPO_URL } from "../src/lib/repo";

const pkg = JSON.parse(readFileSync("package.json", "utf8")) as { version: string };

// The app computes for the current calendar year; pin the date so holidays and working days are stable.
const NOW = new Date("2026-10-01T12:00:00+02:00");

// Tags pick the project in playwright.config.ts: @handy runs only on the phone, @einmal (independent of the
// screen size: build files, metadata) only on the desktop.

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(NOW);
  await page.goto("/");
});

const result = (page: Page) => page.locator("#calc-status");
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Exactly one of the given texts (retrying, unlike reading the text once and comparing). */
const oneOf = (texts: readonly string[], prefix = "") =>
  new RegExp(`^${escape(prefix)}(${texts.map(escape).join("|")})$`);

/** From the first start: enter a monthly net salary (defaults: 12 salaries, 40 h, Mo–Fr, 30 days, NRW). */
async function setUpSalary(page: Page, net = "3000") {
  await page.getByLabel(t.settings.netLabelMonthly).fill(net);
  await page.getByRole("button", { name: t.app.navCalculator, exact: true }).click();
}

const storageKeys = (page: Page) => page.evaluate(() => Object.keys(localStorage));
const summary = (page: Page) => page.locator(".summary");

test("Erststart zeigt die Einstellungen, danach rechnet der Rechner in vier Stufen", async ({ page }) => {
  await expect(page.getByRole("heading", { name: t.settings.title })).toBeVisible();
  await expect(page.getByText(t.settings.intro)).toBeVisible();
  await expect(page.getByLabel(t.calculator.amountLabel)).toBeHidden();

  await setUpSalary(page);
  await expect(page.getByRole("heading", { name: t.settings.title })).toBeHidden();
  await expect(result(page)).toHaveText(oneOf(t.calculator.emptyPrompts));
  const calculator = page.getByRole("region", { name: t.calculator.title });
  await expect(calculator.getByText(t.calculator.amountUnit, { exact: true })).toBeVisible();

  // 3000 € × 12 / (253 − 30 days × 8 h) = 20,18 €/h.
  const amount = page.getByLabel(t.calculator.amountLabel);
  const cases = [
    { value: "15", level: 1, text: t.verdict.level1Headline("45 Minuten"), grey: "15,00 €" },
    { value: "120", level: 2, text: t.verdict.level2Headline("5 Stunden und 57 Minuten"), grey: "120,00 €" },
    {
      value: "600",
      level: 3,
      text: t.verdict.level3Headline("3 Arbeitstage und 6 Stunden"),
      grey: "600,00 €",
    },
    {
      value: "2000",
      level: 4,
      text: t.verdict.level4Headline("12 Arbeitstage und 3 Stunden"),
      grey: "2.000,00 €",
    },
  ];
  for (const c of cases) {
    await amount.fill(c.value);
    await expect(result(page)).toContainText(c.text);
    await expect(result(page)).toHaveClass(new RegExp(`level-${c.level}`));
    // The grey line shows the Betrag as understood, on every Stufe.
    await expect(result(page).locator("p.muted")).toHaveText(c.grey);
  }
  // 2.000 € of 36.000 € a year.
  await expect(result(page)).toContainText(t.verdict.level4Comment("6\u00a0%"));

  await amount.fill("abc");
  await expect(result(page)).toContainText(t.validation.amountInvalid);
});

test("Preise wie im Laden werden verstanden, beim Tippen blitzt kein Fehler auf", async ({ page }) => {
  await setUpSalary(page);
  const amount = page.getByLabel(t.calculator.amountLabel);

  // 3000 € × 12 / (223 days × 8 h) = 20,18 €/h; 1.299 € are 64 h 22 min, i.e. 8 days, Stufe 4.
  for (const price of ["1.299,-", "1.299 EUR", "EUR 1.299"]) {
    await amount.fill(price);
    await expect(result(page)).toHaveClass(/level-4/);
  }

  // Every state on the way to "12,99" is a number, so the error never shows.
  await amount.fill("");
  for (const key of "12,99") {
    await amount.press(key);
    await expect(result(page)).toHaveClass(/level-/);
    await expect(result(page)).not.toContainText(t.validation.amountInvalid);
  }
});

test("„Fertig“ auf der Tastatur schließt sie und lässt das Urteil stehen", async ({ page }) => {
  await setUpSalary(page);
  const amount = page.getByLabel(t.calculator.amountLabel);
  await expect(amount).toHaveAttribute("enterkeyhint", "done");
  await amount.fill("1599");
  await amount.press("Enter");
  await expect(amount).not.toBeFocused();
  await expect(result(page)).toHaveClass(/level-4/);
  await expect(result(page)).toBeInViewport();
});

test("Screenreader hören das Urteil erst nach einer Tipp-Pause, mit „Fertig“ sofort", async ({ page }) => {
  await setUpSalary(page);
  const amount = page.getByLabel(t.calculator.amountLabel);
  const announce = page.locator("#calc-announce");
  await expect(announce).toHaveAttribute("role", "status");
  // The visible result is no live region, and the field points to it only for a hint, not for every verdict.
  await expect(result(page)).not.toHaveAttribute("aria-live");
  await expect(amount).not.toHaveAttribute("aria-describedby");

  await amount.fill("600");
  await expect(result(page)).toContainText(t.verdict.level3Headline("3 Arbeitstage und 6 Stunden"));
  const level3 = t.verdict.level3Headline("3 Arbeitstage und 6 Stunden");
  await expect(announce).not.toContainText(level3);
  await expect(announce).toContainText(level3);

  // "Fertig" does not wait for the pause (well below the delay of 700 ms).
  await amount.fill("2000");
  await amount.press("Enter");
  await expect(announce).toContainText(t.verdict.level4Headline("12 Arbeitstage und 3 Stunden"), { timeout: 400 });

  await amount.fill("abc");
  await expect(amount).toHaveAttribute("aria-describedby", "calc-status");
  await expect(announce).toHaveText(t.validation.amountInvalid);
});

test("Der nächste Preis ersetzt den letzten: Antippen markiert den alten Betrag", async ({ page }) => {
  await setUpSalary(page);
  const amount = page.getByLabel(t.calculator.amountLabel);
  await amount.fill("1599");
  await amount.press("Enter");
  await expect(amount).not.toBeFocused();

  await amount.click();
  await expect
    .poll(() => amount.evaluate((el: HTMLInputElement) => [el.selectionStart, el.selectionEnd]))
    .toEqual([0, 4]);
  await page.keyboard.type("60");
  await expect(amount).toHaveValue("60");
  await expect(result(page)).toHaveClass(/level-2/);
});

test("Ein Minus bekommt einen eigenen Hinweis", async ({ page }) => {
  await setUpSalary(page);
  await page.getByLabel(t.calculator.amountLabel).fill("-49,99");
  await expect(result(page)).toContainText(t.validation.amountNegative);
});

test("Mehr Monatsgehälter machen die Stunde wertvoller", async ({ page }) => {
  await page.getByLabel(t.settings.netLabelMonthly).fill("3000");
  const months = page.getByLabel(t.settings.monthsLabel);
  await expect(months).toHaveValue("12");
  await months.focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await expect(months).toHaveValue("14");
  await expect(summary(page)).toContainText("42.000,00 €");

  // 42.000 € / 1784 h = 23,54 €/h, so 600 € take fewer hours than with 12 salaries (3 Arbeitstage und 6 Stunden).
  await page.getByRole("button", { name: t.app.navCalculator, exact: true }).click();
  await page.getByLabel(t.calculator.amountLabel).fill("600");
  await expect(result(page)).toContainText(t.verdict.level3Headline("3 Arbeitstage und 1 Stunde"));
});

test("Jahresnetto rechnet wie das entsprechende Monatsnetto", async ({ page }) => {
  await page.getByRole("radio", { name: t.settings.yearly, exact: true }).check();
  // The slider only belongs to the monthly salary.
  await expect(page.getByLabel(t.settings.monthsLabel)).toBeHidden();
  await page.getByLabel(t.settings.netLabelYearly).fill("36000");
  await page.getByRole("button", { name: t.app.navCalculator, exact: true }).click();
  await page.getByLabel(t.calculator.amountLabel).fill("600");
  await expect(result(page)).toContainText(t.verdict.level3Headline("3 Arbeitstage und 6 Stunden"));
});

test("Das Bundesland bestimmt die Feiertage", async ({ page }) => {
  await page.getByLabel(t.settings.netLabelMonthly).fill("3000");
  await expect(page.getByText(t.settings.holidaysSummary(11, 8))).toBeVisible();

  // Bayern 2026: 13 Feiertage, davon 4 am Wochenende (Mariä Himmelfahrt, 3. Oktober, Allerheiligen, 2. Weihnachtstag).
  await page.getByLabel(t.settings.stateLabel).selectOption({ label: "Bayern" });
  await expect(page.getByText(t.settings.holidaysSummary(13, 9))).toBeVisible();
  await expect(summary(page)).toContainText(`${t.settings.workingDaysPerYear}222`);

  // After a reload with valid data the app opens the calculator; the choice must still be there.
  await page.reload();
  await page.getByRole("button", { name: t.app.navSettings }).click();
  await expect(page.getByLabel(t.settings.stateLabel)).toHaveValue("BY");
});

test("Der eingegebene Betrag übersteht einen Abstecher in die Einstellungen", async ({ page }) => {
  await setUpSalary(page);
  await page.getByLabel(t.calculator.amountLabel).fill("600");
  await page.getByRole("button", { name: t.app.navSettings }).click();
  await page.getByRole("button", { name: t.app.navCalculator, exact: true }).click();
  await expect(page.getByLabel(t.calculator.amountLabel)).toHaveValue("600");
});

test("Gehaltsdaten bleiben nach einem Reload erhalten, dann startet der Rechner", async ({ page }) => {
  await setUpSalary(page);
  await page.reload();
  await expect(page.getByLabel(t.calculator.amountLabel)).toBeVisible();
  await page.getByRole("button", { name: t.app.navSettings }).click();
  await expect(page.getByLabel(t.settings.netLabelMonthly)).toHaveValue("3000");
});

test("Das Nettofeld trägt in beiden Eingabearten ein Euro-Zeichen", async ({ page }) => {
  // The calculator stays mounted (hidden) and has its own sign, so look only inside the settings.
  const sign = page.getByRole("region", { name: t.settings.title }).getByText(t.settings.netUnit, { exact: true });
  await expect(page.getByLabel(t.settings.netLabelMonthly)).toBeVisible();
  await expect(sign).toBeVisible();

  await page.getByRole("radio", { name: t.settings.yearly, exact: true }).check();
  await expect(page.getByLabel(t.settings.netLabelYearly)).toBeVisible();
  await expect(sign).toBeVisible();
});

test("Erststart: Mit gültigen Gehaltsdaten führt ein Button direkt unter dem Netto zum Rechner, das Betragsfeld hat den Fokus", async ({ page }) => {
  const firstStep = page.locator(".first-step");
  await expect(firstStep).toBeHidden();
  await expect(page.getByRole("button", { name: t.settings.toCalculator })).toHaveCount(0);
  await expect(page.getByLabel(t.calculator.amountLabel)).not.toBeFocused();

  await page.getByLabel(t.settings.netLabelMonthly).fill("3000");
  // 3000 € × 12 / (223 days × 8 h) = 20,18 €/h, right below the net salary, before the other fields.
  await expect(firstStep).toContainText(t.settings.firstStartWage("20,18 €"));
  const order = await page.evaluate(() => {
    const step = document.querySelector(".first-step")!;
    const net = document.getElementById("net")!;
    const hours = document.getElementById("weekly-hours")!;
    const follows = (a: Node, b: Node) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
    return { afterNet: follows(net, step), beforeHours: follows(step, hours) };
  });
  expect(order).toEqual({ afterNet: true, beforeHours: true });

  await firstStep.getByRole("button", { name: t.settings.toCalculator }).click();
  await expect(page.getByRole("heading", { name: t.settings.title })).toBeHidden();
  await expect(page.getByLabel(t.calculator.amountLabel)).toBeFocused();

  // The Erststart is over: back in the settings only the button below the summary is left.
  await page.getByRole("button", { name: t.app.navSettings, exact: true }).click();
  await expect(firstStep).toHaveCount(0);
  await expect(page.getByRole("button", { name: t.settings.toCalculator })).toHaveCount(1);
  // Also via the navigation, after a detour to the settings.
  await page.getByRole("button", { name: t.app.navCalculator, exact: true }).click();
  await expect(page.getByLabel(t.calculator.amountLabel)).toBeFocused();
});

test("Erststart zeigt weder Darstellung noch Löschen, erst nach dem ersten Wechsel in den Rechner", async ({ page }) => {
  const theme = page.getByRole("heading", { name: t.theme.legend });
  const deleteAll = page.getByRole("button", { name: t.privacy.deleteButton });
  await expect(page.getByText(t.privacy.text)).toBeVisible();
  await expect(theme).toHaveCount(0);
  await expect(deleteAll).toHaveCount(0);

  await page.getByLabel(t.settings.netLabelMonthly).fill("3000");
  await expect(theme).toHaveCount(0);
  await setUpSalary(page);
  await page.getByRole("button", { name: t.app.navSettings, exact: true }).click();
  await expect(theme).toBeVisible();
  await expect(deleteAll).toBeVisible();
});

test("Mit gespeicherten Gehaltsdaten startet der Rechner ohne Fokus im Betragsfeld", async ({ page }) => {
  await page.getByLabel(t.settings.netLabelMonthly).fill("3000");
  await page.reload();
  await expect(page.getByLabel(t.calculator.amountLabel)).toBeVisible();
  await expect(page.getByLabel(t.calculator.amountLabel)).not.toBeFocused();
});

test("Ungültige Gehaltsdaten zeigen Fehler und einen Hinweis im Rechner", async ({ page }) => {
  const net = page.getByLabel(t.settings.netLabelMonthly);
  await net.fill("abc");
  await net.blur();
  await expect(page.getByText(t.validation.netInvalid(t.settings.monthly))).toBeVisible();
  await page.getByRole("button", { name: t.app.navCalculator, exact: true }).click();
  await expect(result(page)).toContainText(t.calculator.settingsMissing(t.settings.fieldNames.net));
  // No hourly wage to show, only the way to the settings.
  await expect(page.locator(".basis")).toHaveText(t.calculator.settingsLink);

  // The way back leads straight to the field that needs attention, and the form says what is still open.
  await page.getByRole("button", { name: t.calculator.settingsLink }).click();
  await expect(page.getByLabel(t.settings.netLabelMonthly)).toBeFocused();
  await expect(page.getByText(t.settings.pending(t.settings.fieldNames.net))).toBeVisible();
});

// NRW 2026, Mo–Fr: 261 Wochentage − 8 Feiertage = 253 Tage, also bleibt mit 253 Urlaubstagen keiner übrig.
const weekday = (value: number) => t.weekdays.find((d) => d.value === value)!.label;

test("Zu viele Urlaubstage zeigen den Fehler in den Einstellungen und einen Hinweis im Rechner", async ({ page }) => {
  await page.getByLabel(t.settings.netLabelMonthly).fill("3000");
  await expect(page.getByRole("heading", { name: t.settings.summaryTitle(2026) })).toBeVisible();

  const vacation = page.getByLabel(t.settings.vacationLabel);
  await vacation.fill("253");
  await vacation.blur();
  await expect(page.getByText(t.validation.noWorkingDaysLeft)).toBeVisible();
  await expect(vacation).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByRole("heading", { name: t.settings.summaryTitle(2026) })).toBeHidden();

  await page.getByRole("button", { name: t.app.navCalculator, exact: true }).click();
  await expect(result(page)).toContainText(t.calculator.settingsMissing(t.settings.fieldNames.vacationDays));
});

test("Wer Arbeitstage abwählt, bis keiner übrig bleibt, sieht den Fehler an den Urlaubstagen", async ({ page }) => {
  await page.getByLabel(t.settings.netLabelMonthly).fill("3000");
  await page.getByLabel(t.settings.weeklyHoursLabel).fill("8");
  await page.getByLabel(t.settings.vacationLabel).fill("200");
  await expect(page.getByText(t.validation.noWorkingDaysLeft)).toBeHidden();

  // Nur noch montags: 52 Montage − Oster- und Pfingstmontag = 50 Arbeitstage, weniger als 200 Urlaubstage.
  for (const day of [2, 3, 4, 5]) await page.getByLabel(weekday(day), { exact: true }).uncheck();
  await expect(page.getByText(t.validation.noWorkingDaysLeft)).toBeVisible();
});

test("Wer Arbeitstage abwählt, bis ein Tag über 24 Stunden hätte, sieht den Fehler an den Wochenstunden", async ({
  page,
}) => {
  await page.getByLabel(t.settings.netLabelMonthly).fill("3000");
  // The weekly hours stay at the default 40 and are never touched; only the workdays change.
  for (const day of [2, 3, 4, 5]) await page.getByLabel(weekday(day), { exact: true }).uncheck();

  await expect(page.getByText(t.validation.hoursPerDayTooMany)).toBeVisible();
  await expect(page.getByLabel(t.settings.weeklyHoursLabel)).toHaveAttribute("aria-invalid", "true");
  await page.getByRole("button", { name: t.app.navCalculator, exact: true }).click();
  await expect(result(page)).toContainText(t.calculator.settingsMissing(t.settings.fieldNames.weeklyHours));
});

test("Erststart: Nach einem Abstecher in den Rechner bleiben nie berührte Felder ohne Fehler", async ({ page }) => {
  await page.getByLabel(t.settings.vacationLabel).fill("28");
  await page.getByRole("button", { name: t.app.navCalculator, exact: true }).click();
  await page.getByRole("button", { name: t.app.navSettings }).click();
  await expect(page.getByText(t.validation.netMissing(t.settings.monthly))).toBeHidden();
});

test("Gespeicherte Daten ohne Arbeitstag: Start in den Einstellungen, Fehler sofort sichtbar", async ({ page }) => {
  await page.getByLabel(t.settings.netLabelMonthly).fill("3000");
  await page.getByLabel(t.settings.vacationLabel).fill("253");
  await page.reload();

  await expect(page.getByRole("heading", { name: t.settings.title })).toBeVisible();
  await expect(page.getByText(t.validation.noWorkingDaysLeft)).toBeVisible();
});

test("Feiertagsliste zeigt NRW 2026 mit freien Tagen", async ({ page }) => {
  await page.getByLabel(t.settings.netLabelMonthly).fill("3000");
  await page.getByText(t.settings.holidaysSummary(11, 8)).click();
  const holidays = summary(page).getByRole("listitem");
  const offDays = holidays.filter({ hasText: t.settings.holidayOffDay });
  await expect(holidays).toHaveCount(11);
  await expect(offDays).toHaveCount(3);
  await expect(offDays.first()).toContainText(t.holidays.unityDay);
});

test("So wird gerechnet ist ein Kassenbon: Wert rechts, Stundenlohn als Summe", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.getByLabel(t.settings.netLabelMonthly).fill("3000");
  const list = summary(page).locator("dl");

  // Screen readers still get a plain list of term and value, nothing in between.
  const rows = [
    [t.settings.annualNet, "36.000,00\u00a0€"],
    [t.settings.workingDaysPerYear, "223"],
    [t.settings.hoursPerDay, "8"],
    [t.settings.hourlyWage, "20,18\u00a0€"],
  ];
  await expect(list.getByRole("term")).toHaveText(rows.map(([term]) => term));
  await expect(list.getByRole("definition")).toHaveText(rows.map(([, value]) => value));

  // Every value ends at the right edge of the receipt, on the line its (possibly wrapped) term ends on.
  const listBox = (await list.boundingBox())!;
  for (const [term] of rows) {
    const termBox = (await list.getByRole("term").filter({ hasText: term }).boundingBox())!;
    const valueBox = (await list.getByRole("definition").nth(rows.findIndex(([x]) => x === term)).boundingBox())!;
    expect(Math.abs(valueBox.x + valueBox.width - (listBox.x + listBox.width))).toBeLessThan(1);
    expect(valueBox.x).toBeGreaterThan(termBox.x + termBox.width);
    expect(Math.abs(valueBox.y + valueBox.height - (termBox.y + termBox.height))).toBeLessThan(4);
  }

  const fontSize = (el: Element) => parseFloat(getComputedStyle(el).fontSize);

  // The net hourly wage is the total: set larger than the other values.
  const values = list.getByRole("definition");
  expect(await values.last().evaluate(fontSize)).toBeGreaterThan(await values.first().evaluate(fontSize));
  expect(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)).toBe(false);
});

/** Past the Erststart into the settings, where the Darstellung and the delete button are. */
async function openSettingsWithData(page: Page) {
  await setUpSalary(page);
  await page.getByRole("button", { name: t.app.navSettings, exact: true }).click();
}

const revertLink = (page: Page) => page.getByRole("button", { name: t.settings.revertLink });

test("Änderungen zurücksetzen: der Stand beim Betreten kommt zurück, auch gespeichert", async ({ page }) => {
  await openSettingsWithData(page);
  const monday = page.getByLabel(weekday(1), { exact: true });
  // Just looking changes nothing, so there is nothing to revert.
  await expect(revertLink(page)).toHaveCount(0);

  await monday.uncheck();
  await expect(page.getByText(t.settings.revertSaved)).toBeVisible();
  await revertLink(page).click();

  await expect(monday).toBeChecked();
  await expect(revertLink(page)).toHaveCount(0);
  await expect(page.getByRole("heading", { name: t.settings.title })).toBeFocused();
  await expect(page.getByRole("status").filter({ hasText: t.settings.reverted })).toBeAttached();
  await page.reload();
  await page.getByRole("button", { name: t.app.navSettings, exact: true }).click();
  await expect(monday).toBeChecked();
});

test("Änderungen zurücksetzen hilft auch aus ungültigen Gehaltsdaten heraus", async ({ page }) => {
  await openSettingsWithData(page);
  const weekly = page.getByLabel(t.settings.weeklyHoursLabel);
  await weekly.fill("");
  await weekly.blur();
  await expect(page.getByText(t.settings.pending(t.settings.fieldNames.weeklyHours))).toBeVisible();
  await revertLink(page).click();
  await expect(weekly).toHaveValue("40");
  await expect(summary(page)).toBeVisible();
});

test("Nach Rechner und zurück ist der neue Stand der Ausgangspunkt", async ({ page }) => {
  await openSettingsWithData(page);
  await page.getByLabel(weekday(1), { exact: true }).uncheck();
  await expect(revertLink(page)).toBeVisible();
  await page.getByRole("button", { name: t.app.navCalculator, exact: true }).click();
  await page.getByRole("button", { name: t.app.navSettings, exact: true }).click();
  await expect(revertLink(page)).toHaveCount(0);
  await expect(page.getByLabel(weekday(1), { exact: true })).not.toBeChecked();
});

test("Im Erststart gibt es nichts zurückzusetzen", async ({ page }) => {
  await page.getByLabel(t.settings.netLabelMonthly).fill("3000");
  await page.getByLabel(weekday(1), { exact: true }).uncheck();
  await expect(summary(page)).toBeVisible();
  await expect(revertLink(page)).toHaveCount(0);
});

test("Darstellung lässt sich umschalten und wird gemerkt", async ({ page }) => {
  await openSettingsWithData(page);
  const root = page.locator("html");
  await page.getByLabel(t.theme.dark, { exact: true }).check();
  await expect(root).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(root).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: t.app.navSettings, exact: true }).click();
  await page.getByLabel(t.theme.system, { exact: true }).check();
  await expect(root).not.toHaveAttribute("data-theme");
});

test.describe("Startskript", () => {
  // The service worker would serve the bundles from its cache, past page.route.
  test.use({ serviceWorkers: "block" });

  test("setzt eine gespeicherte Darstellung schon ohne das JavaScript der App", async ({ page }) => {
    await openSettingsWithData(page);
    await page.getByLabel(t.theme.dark, { exact: true }).check();
    // Applied means the effects ran, so the choice is saved before the reload.
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.route("**/assets/*.js", (route) => route.abort());
    await page.reload();

    await expect(page.getByLabel(t.theme.dark, { exact: true })).toHaveCount(0);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  });
});

const deleteButton = (page: Page) => page.getByRole("button", { name: t.privacy.deleteButton });
const undoButton = (page: Page) => page.getByRole("button", { name: t.privacy.undoButton });

test("Alle Daten löschen leert den Speicher sofort, ohne Browser-Dialog, und beginnt wieder mit dem Erststart", async ({
  page,
}) => {
  await openSettingsWithData(page);
  await page.getByLabel(t.theme.dark, { exact: true }).check();
  await expect.poll(async () => (await storageKeys(page)).length).toBeGreaterThan(1);

  const dialogs: string[] = [];
  page.on("dialog", (dialog) => {
    dialogs.push(dialog.message());
    void dialog.dismiss();
  });
  await deleteButton(page).click();

  // Empty right away, not only once the time for the undo is up.
  await expect.poll(() => storageKeys(page)).toEqual([]);
  await expect(page.getByLabel(t.settings.netLabelMonthly)).toHaveValue("");
  await expect(page.locator("html")).not.toHaveAttribute("data-theme");
  await expect(page.getByRole("status").filter({ hasText: t.privacy.deleted })).toBeVisible();
  await expect(undoButton(page)).toBeVisible();
  // The button is gone with the data; the focus moves to "Rückgängig", which takes its place.
  await expect(deleteButton(page)).toHaveCount(0);
  await expect(page.getByRole("heading", { name: t.theme.legend })).toHaveCount(0);
  await expect(undoButton(page)).toBeFocused();
  expect(dialogs).toEqual([]);
});

test("Rückgängig stellt Gehaltsdaten und Darstellung wieder her und speichert sie", async ({ page }) => {
  await openSettingsWithData(page);
  await page.getByLabel(t.theme.dark, { exact: true }).check();
  await expect.poll(async () => (await storageKeys(page)).length).toBeGreaterThan(1);
  const before = (await storageKeys(page)).sort();

  await deleteButton(page).click();
  await expect.poll(() => storageKeys(page)).toEqual([]);
  await undoButton(page).click();

  await expect(page.getByLabel(t.settings.netLabelMonthly)).toHaveValue("3000");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(undoButton(page)).toHaveCount(0);
  await expect(deleteButton(page)).toBeFocused();
  await expect.poll(async () => (await storageKeys(page)).sort()).toEqual(before);
  await page.reload();
  await expect(page.getByLabel(t.calculator.amountLabel)).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test.describe("Frist für Rückgängig", () => {
  test.beforeEach(async ({ page }) => {
    // Fake timers, so the time for the undo can be fast-forwarded.
    await page.clock.install({ time: NOW });
    await page.reload();
    await openSettingsWithData(page);
  });

  test("ohne Rückgängig ist nach Ablauf alles gelöscht und der Knopf weg, auch wenn er per Maus den Fokus hat", async ({
    page,
  }) => {
    await deleteButton(page).click();
    await expect(undoButton(page)).toBeFocused();
    await page.clock.runFor(10_000);
    await expect(undoButton(page)).toHaveCount(0);
    // The focus does not fall back to the page, but goes to the top of the empty form.
    await expect(page.getByRole("heading", { name: t.settings.title })).toBeFocused();
    await expect(page.getByText(t.privacy.deleted)).toHaveCount(0);
    await expect(deleteButton(page)).toHaveCount(0);
    expect(await storageKeys(page)).toEqual([]);
    await page.reload();
    await expect(page.getByLabel(t.settings.netLabelMonthly)).toHaveValue("");
  });

  test("wer per Tastatur löscht, landet auf Rückgängig, und die Frist pausiert, solange es den Fokus hat", async ({
    page,
  }) => {
    await deleteButton(page).focus();
    await page.keyboard.press("Enter");
    await expect(undoButton(page)).toBeFocused();
    await page.clock.runFor(30_000);
    await expect(undoButton(page)).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(page.getByLabel(t.settings.netLabelMonthly)).toHaveValue("3000");
    await expect(deleteButton(page)).toBeFocused();
  });

  test("ohne Fokus läuft die Frist auch nach dem Löschen per Tastatur ab", async ({ page }) => {
    await deleteButton(page).focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Shift+Tab");
    await expect(undoButton(page)).not.toBeFocused();
    await page.clock.runFor(10_000);
    await expect(undoButton(page)).toHaveCount(0);
  });

  test("ein erneuter Tipp auf „Einstellungen“ lässt Rückgängig stehen", async ({ page }) => {
    await deleteButton(page).click();
    await page.getByRole("button", { name: t.app.navSettings, exact: true }).click();
    await expect(undoButton(page)).toBeVisible();
  });

  test("wer nach dem Löschen etwas eingibt, macht das Löschen endgültig", async ({ page }) => {
    await deleteButton(page).click();
    await page.getByLabel(t.settings.netLabelMonthly).fill("2000");
    await expect(undoButton(page)).toHaveCount(0);
    await page.clock.runFor(10_000);
    await expect(page.getByLabel(t.settings.netLabelMonthly)).toHaveValue("2000");
  });
});

test("Der Rechner nennt seine Rechengrundlage und führt zu den Gehaltsdaten", async ({ page }) => {
  await setUpSalary(page);
  // 3000 € × 12 / (223 days × 8 h) = 20,18 €/h; shown before any Betrag, it does not change with it.
  await expect(page.getByText(t.calculator.basis("20,18 €"))).toBeVisible();
  await page.getByRole("button", { name: t.calculator.basisLink }).click();
  await expect(page.getByRole("heading", { name: t.settings.title })).toBeFocused();
});

test("Der Datenschutz-Hinweis führt zur Datenschutz-Karte", async ({ page }) => {
  await setUpSalary(page);
  await page.getByRole("button", { name: t.footer.privacyLink }).click();
  await expect(page.getByRole("heading", { name: t.privacy.title })).toBeFocused();
  await expect(page.getByRole("heading", { name: t.privacy.title })).toBeInViewport();
});

test("Der Datenschutz-Hinweis unten steht nur in der Rechner-Ansicht", async ({ page }) => {
  const note = page.getByText(t.footer.privacyNote);
  await expect(note).toBeHidden();
  await setUpSalary(page);
  await expect(note).toBeVisible();
  await page.getByRole("button", { name: t.app.navSettings }).click();
  await expect(note).toBeHidden();
});

test("Fußzeile zeigt Version, Links und einen Spruch", async ({ page }) => {
  await expect(page.getByText(t.footer.versionLine(pkg.version).before)).toBeVisible();
  await expect(page.getByRole("link", { name: t.footer.repoLabel })).toHaveAttribute("href", REPO_URL);
  // The build runs inside the git checkout, so the version links to a real commit.
  await expect(page.getByTitle(t.footer.commitTitle)).toHaveAttribute(
    "href",
    new RegExp(`^${escape(REPO_URL)}/commit/[0-9a-f]{7}$`),
  );
  await expect(page.getByText(t.footer.creditPrefix)).toHaveText(oneOf(t.footer.quips, `${t.footer.creditPrefix} `));
});

test("Auf dem Handy passt alles in die Breite", { tag: "@handy" }, async ({ page }) => {
  const scrollsSideways = () =>
    page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  await page.getByLabel(t.settings.netLabelMonthly).fill("3000");
  await page.getByText(t.settings.holidaysSummary(11, 8)).click();
  expect(await scrollsSideways()).toBe(false);

  await page.getByRole("button", { name: t.app.navCalculator, exact: true }).click();
  await page.getByLabel(t.calculator.amountLabel).fill("1000000");
  await expect(result(page)).toHaveClass(/level-4/);
  expect(await scrollsSideways()).toBe(false);

  // The smallest phones, with amounts whose working days run to many digits ("2.066 Arbeitstage", "49.554 …").
  await page.setViewportSize({ width: 320, height: 640 });
  for (const value of ["50000", "1000000", "999999999999"]) {
    await page.getByLabel(t.calculator.amountLabel).fill(value);
    await expect(result(page)).toHaveClass(/level-4/);
    expect(await scrollsSideways()).toBe(false);
  }
});

test("Ist als App installierbar: Manifest und Symbole sind erreichbar", { tag: "@einmal" }, async ({ page, request }) => {
  const href = await page.locator('link[rel="manifest"]').getAttribute("href");
  expect(href).toBeTruthy();
  const manifest = await (await request.get(href!)).json();
  expect(manifest.name).toBe(t.app.title);
  expect(manifest.display).toBe("standalone");
  expect(manifest.icons.map((i: { purpose: string }) => i.purpose)).toEqual(["any", "any", "maskable"]);
  for (const icon of manifest.icons) {
    const response = await request.get(icon.src);
    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toBe("image/png");
  }
});

test("Funktioniert nach dem ersten Besuch auch offline", async ({ page, context }) => {
  // First visit installs the service worker; it takes control right away (clients.claim).
  await page.evaluate(() => navigator.serviceWorker.ready);
  await expect.poll(() => page.evaluate(() => navigator.serviceWorker.controller !== null)).toBe(true);
  await setUpSalary(page);

  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole("heading", { name: t.app.title })).toBeVisible();
  await page.getByLabel(t.calculator.amountLabel).fill("600");
  await expect(result(page)).toContainText(t.verdict.level3Headline("3 Arbeitstage und 6 Stunden"));
});

test("Hat eine Link-Vorschau für Messenger (Open Graph)", { tag: "@einmal" }, async ({ page, request }) => {
  const meta = (selector: string) => page.locator(`meta[${selector}]`).getAttribute("content");
  expect(await meta('name="description"')).toBe(t.app.description);
  expect(await meta('property="og:title"')).toBe(t.app.title);
  expect(await meta('property="og:description"')).toBe(t.app.tagline);
  const image = await meta('property="og:image"');
  expect(image).toMatch(/^https:\/\/.+\/og-image\.png$/);
  // The tag points to the live site; the same file must exist in this build.
  const response = await request.get("og-image.png");
  expect(response.ok()).toBe(true);
  expect(response.headers()["content-type"]).toBe("image/png");
});

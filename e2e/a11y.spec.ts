import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { de as t } from "../src/i18n/de";
import { KEYS } from "../src/lib/preferences";

// Same fixed date as app.spec.ts, so the settings summary and the holiday list look the same every run.
const NOW = new Date("2026-10-01T12:00:00+02:00");

/** Accessibility rules (WCAG 2.1 AA, colour contrast included) for what is visible right now. */
async function expectNoViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  // Only id, affected elements and the reason, so a failure says what to fix without a wall of JSON.
  const summary = violations.map((v) => ({
    rule: v.id,
    nodes: v.nodes.map((n) => `${n.target.join(" ")}: ${n.failureSummary ?? ""}`),
  }));
  expect(summary).toEqual([]);
}

// "System" in light and dark checks the media query, "Dunkel" checks the manual choice (data-theme). The switch
// is not shown in the Erststart, so the manual choice is stored before the app starts.
const themes = [
  { name: "hell (System)", colorScheme: "light", pick: null, dark: false },
  { name: "dunkel (System)", colorScheme: "dark", pick: null, dark: true },
  { name: "dunkel (manuell)", colorScheme: "light", pick: "dark", dark: true },
  { name: "hell (manuell)", colorScheme: "dark", pick: "light", dark: false },
] as const;

/** Relative luminance (WCAG) of a computed CSS color like "rgb(58, 68, 71)". */
function luminance(color: string): number {
  const [r, g, b] = (color.match(/\d+(\.\d+)?/g) ?? []).slice(0, 3).map((c) => {
    const v = Number(c) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Fill, edge and text of the selected view tab, the checked segment and a checked weekday, plus the card behind them. */
async function selectedStyles(page: Page) {
  const read = (el: Element) => {
    const s = getComputedStyle(el);
    return { background: s.backgroundColor, border: s.borderTopColor, borderWidth: s.borderTopWidth, color: s.color };
  };
  const targets = [
    page.locator('.view-tab[aria-current="page"]'),
    page.locator(".segmented input:checked + span").first(),
    page.locator(".day input:checked + span").first(),
  ];
  const card = await page.locator(".card").first().evaluate((el) => getComputedStyle(el).backgroundColor);
  return { card, selected: await Promise.all(targets.map((l) => l.evaluate(read))) };
}

for (const theme of themes) {
  test.describe(`Barrierefreiheit, ${theme.name}`, () => {
    test.beforeEach(async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme.colorScheme });
      await page.clock.setFixedTime(NOW);
      if (theme.pick) {
        await page.addInitScript(([key, value]) => localStorage.setItem(key, JSON.stringify(value)), [KEYS.theme, theme.pick]);
      }
      await page.goto("/");
    });

    test("Einstellungen mit Fehler, Übersicht und Feiertagsliste", async ({ page }) => {
      const weekly = page.getByLabel(t.settings.weeklyHoursLabel);
      await weekly.fill("abc");
      await weekly.blur();
      await expect(weekly).toHaveAttribute("aria-invalid", "true");
      await expectNoViolations(page);

      await weekly.fill("40");
      await page.getByLabel(t.settings.netLabelMonthly).fill("3000");
      await page.getByText(t.settings.holidaysSummary(11, 8)).click();
      await expect(page.locator(".holidays li").first()).toBeVisible();
      await expectNoViolations(page);
    });

    test("Einstellungen nach dem Erststart: Darstellung, Löschen und Rückgängig", async ({ page }) => {
      await page.getByLabel(t.settings.netLabelMonthly).fill("3000");
      await page.getByRole("button", { name: t.app.navCalculator, exact: true }).click();
      await page.getByRole("button", { name: t.app.navSettings, exact: true }).click();
      await expect(page.getByRole("button", { name: t.privacy.deleteButton })).toBeVisible();
      await expectNoViolations(page);
      await page.getByRole("button", { name: t.privacy.deleteButton }).click();
      await expect(page.getByRole("button", { name: t.privacy.undoButton })).toBeVisible();
      await expectNoViolations(page);
    });

    test("Einstellungen mit Zeile zum Zurücksetzen", async ({ page }) => {
      await page.getByLabel(t.settings.netLabelMonthly).fill("3000");
      await page.getByRole("button", { name: t.app.navCalculator, exact: true }).click();
      await page.getByRole("button", { name: t.app.navSettings, exact: true }).click();
      await page.getByLabel(t.settings.vacationLabel).fill("25");
      await expect(page.getByRole("button", { name: t.settings.revertLink })).toBeVisible();
      await expectNoViolations(page);
      await page.getByRole("button", { name: t.settings.revertLink }).click();
      await expect(page.getByText(t.settings.reverted)).toBeVisible();
      await expectNoViolations(page);
    });

    test("Auswahl in Ansichtswechsel, Segmenten und Wochentagen", async ({ page }) => {
      await page.getByLabel(t.settings.netLabelMonthly).fill("3000");
      await page.getByRole("button", { name: t.app.navCalculator, exact: true }).click();
      await page.getByRole("button", { name: t.app.navSettings, exact: true }).click();
      const { card, selected } = await selectedStyles(page);
      for (const s of selected) {
        if (theme.dark) {
          // A dark fill set off by a strong light edge, so the verdict stays the brightest thing on screen.
          expect(s.background).toBe("rgb(58, 68, 71)");
          expect(s.borderWidth).toBe("2px");
          expect(contrast(s.color, s.background)).toBeGreaterThanOrEqual(4.5);
          expect(contrast(s.border, card)).toBeGreaterThanOrEqual(3);
        } else {
          // Light theme unchanged: anthracite with white text.
          expect(s.background).toBe("rgb(41, 49, 51)");
          expect(s.color).toBe("rgb(255, 255, 255)");
          expect(s.borderWidth).toBe("1px");
        }
      }
      await expectNoViolations(page);
    });

    test("Rechner: Leerzustand, Fehler und alle vier Stufen", async ({ page }) => {
      await page.getByLabel(t.settings.netLabelMonthly).fill("3000");
      await page.getByRole("button", { name: t.app.navCalculator, exact: true }).click();
      const amount = page.getByLabel(t.calculator.amountLabel);
      const status = page.locator("#calc-status");
      await expect(amount).toBeVisible();
      await expectNoViolations(page);

      await amount.fill("abc");
      await expect(status).toContainText(t.validation.amountInvalid);
      await expectNoViolations(page);

      for (const [value, level] of [["15", 1], ["120", 2], ["600", 3], ["2000", 4]] as const) {
        await amount.fill(value);
        await expect(status).toHaveClass(new RegExp(`level-${level}`));
        await expectNoViolations(page);
      }
    });
  });
}

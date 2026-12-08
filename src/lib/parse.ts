import { t } from "../i18n";

const GERMAN_NUMBER = /^\d{1,3}(\.\d{3})+(,\d+)?$|^\d+(,\d+)?$/;
const PLAIN_NUMBER = /^\d+(\.\d+)?$/;

/** One currency mark, in front ("€ 50", "EUR 49,99") or behind ("50 €", "49,99 EUR", "50 Euro"). */
const CURRENCY = /^(?:€|euro?)(?=\d)|(?<=[\d.,\-–—])(?:€|euro?)$/i;
/** Whole euros as price tags write them: "1.299,-" or "49,–". */
const WHOLE_EUROS = /,[-–—]$/;
/** A separator just typed on the way to "12,99" or "1.599" keeps the number so far. */
const TRAILING_SEPARATOR = /(?<=\d)[.,]$/;

/**
 * Parses user input such as "1.234,56", "1234,56", "1234.56", "€ 50", "49,99 EUR" or "1.299,-".
 * A trailing separator ("12,") counts as the number typed so far.
 * Returns NaN for empty, negative or otherwise malformed input.
 */
export function parseNumber(input: string): number {
  const text = input
    .replace(/\s/g, "")
    .replace(CURRENCY, "")
    .replace(WHOLE_EUROS, "")
    .replace(TRAILING_SEPARATOR, "");
  if (text === "") return NaN;
  if (GERMAN_NUMBER.test(text)) return Number(text.replace(/\./g, "").replace(",", "."));
  if (PLAIN_NUMBER.test(text)) return Number(text);
  return NaN;
}

/** "-5", "€ -50" or "-1.299,-": a number apart from its minus sign, which deserves its own message. */
function isNegativeNumber(input: string): boolean {
  const text = input.replace(/\s/g, "").replace(/^(?:€|euro?)/i, "");
  return text.startsWith("-") && Number.isFinite(parseNumber(text.slice(1)));
}

export type ParsedAmount = { ok: true; amount: number } | { ok: false; error: string };

export function parseAmount(input: string): ParsedAmount {
  if (input.trim() === "") return { ok: false, error: t.validation.amountMissing };
  const amount = parseNumber(input);
  if (!Number.isFinite(amount)) {
    return { ok: false, error: isNegativeNumber(input) ? t.validation.amountNegative : t.validation.amountInvalid };
  }
  if (amount <= 0) return { ok: false, error: t.validation.amountZero };
  if (amount > 1e12) return { ok: false, error: t.validation.amountTooLarge };
  return { ok: true, amount };
}

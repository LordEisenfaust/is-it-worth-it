import { useEffect, useRef, useState } from "react";
import { t } from "../i18n";
import { pickFrom } from "../lib/random";
import type { SettingsOutcome } from "../lib/settings";
import { evaluateAmount } from "../lib/verdict";

interface Props {
  /** Changes whenever the app switches to the calculator; the amount field then takes the focus. */
  focusRequest: number;
  /** The evaluated Gehaltsdaten; their details are shown in the settings, not here. */
  outcome: SettingsOutcome;
}

export function Calculator({ focusRequest, outcome }: Props) {
  const [amountText, setAmountText] = useState("");
  const amountRef = useRef<HTMLInputElement>(null);
  // 0 is the page load: no focus then, so a phone does not open its keyboard unasked.
  useEffect(() => {
    if (focusRequest > 0) amountRef.current?.focus();
  }, [focusRequest]);
  // A different nudge on every page load; stays the same while the page is open.
  const [emptyPrompt] = useState(() => pickFrom(t.calculator.emptyPrompts));

  const result = evaluateAmount(amountText, outcome);
  const statusRef = useRef<HTMLDivElement>(null);

  // "Fertig" on the phone keyboard submits the form: the keyboard closes and the whole verdict comes into view.
  function closeKeyboard(e: React.FormEvent) {
    e.preventDefault();
    amountRef.current?.blur();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    statusRef.current?.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
  }

  return (
    <section aria-labelledby="calc-title" className="card">
      <h2 id="calc-title" className="visually-hidden">{t.calculator.title}</h2>
      <form onSubmit={closeKeyboard}>
        <div className="field">
          <label htmlFor="amount">{t.calculator.amountLabel}</label>
          <div className="input-affix">
            <input
              ref={amountRef}
              id="amount"
              type="text"
              inputMode="decimal"
              enterKeyHint="done"
              autoComplete="off"
              placeholder={t.calculator.amountPlaceholder}
              value={amountText}
              onChange={(e) => setAmountText(e.target.value)}
              aria-describedby="calc-status"
              aria-invalid={result.kind === "hint" && result.cause === "amount"}
            />
            {/* Decorative: the label already says "in Euro". */}
            <span className="affix" aria-hidden="true">
              {t.calculator.amountUnit}
            </span>
          </div>
        </div>

        <div
          ref={statusRef}
          id="calc-status"
          className={result.kind === "verdict" ? `result level-${result.level}` : "result"}
          aria-live="polite"
        >
          {result.kind === "verdict" ? (
            <>
              <p className="result-primary">{result.headline}</p>
              <p>{result.comment}</p>
              {result.greyLine && <p className="muted result-figures">{result.greyLine}</p>}
            </>
          ) : result.kind === "hint" ? (
            <p className="error">{result.text}</p>
          ) : (
            <p className="muted">{emptyPrompt}</p>
          )}
        </div>
      </form>
    </section>
  );
}

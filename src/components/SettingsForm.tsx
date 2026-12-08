import { t } from "../i18n";
import { formatEuro, formatHolidayDate, formatHoursPerDay } from "../lib/format";
import { STATE_CODES, STATE_NAMES, type StateCode } from "../lib/holidays";
import {
  firstInvalidField,
  MAX_MONTHS,
  MIN_MONTHS,
  type IncomeMode,
  type SettingsField,
  type SettingsDraft,
  type SettingsInput,
  type SettingsOutcome,
  type VisibleErrors,
} from "../lib/settings";

/** The element to focus for each field, e.g. from the hint in the calculator; the workdays start at Monday. */
export const FIELD_INPUT_IDS: Record<SettingsField, string> = {
  net: "net",
  monthsPerYear: "months",
  weeklyHours: "weekly-hours",
  workdays: "workday-1",
  vacationDays: "vacation",
};

interface Props {
  draft: SettingsDraft;
  /** The evaluated Gehaltsdaten; used here for the summary once they are usable. */
  outcome: SettingsOutcome;
  /** The sichtbare Feldfehler (see `visibleErrors`); the form shows them and decides nothing about visibility. */
  errors: VisibleErrors;
  onChange: (draft: SettingsDraft) => void;
  /** Text fields report a touch on blur, workdays and state on change. */
  onTouch: (input: SettingsInput) => void;
  /** Shown once the Gehaltsdaten are usable, so the first start does not end below the form. */
  onShowCalculator: () => void;
  /** Erststart: the way on to the calculator also sits right below the net salary, the one field without a default. */
  firstStart: boolean;
  revert: Revert;
}

/** "Änderungen zurücksetzen" below the form. */
interface Revert {
  /** The draft differs from the Stand beim Betreten: shows "schon gespeichert" and the way back. */
  possible: boolean;
  /** Just reverted: the status line says so until the next change. */
  done: boolean;
  onRevert: () => void;
}

export function SettingsForm({
  draft,
  outcome,
  errors,
  onChange,
  onTouch,
  onShowCalculator,
  firstStart,
  revert,
}: Props) {
  const set = <K extends keyof SettingsDraft>(key: K, value: SettingsDraft[K]) =>
    onChange({ ...draft, [key]: value });

  const netLabel = draft.mode === "monthly" ? t.settings.netLabelMonthly : t.settings.netLabelYearly;
  const info = outcome.ok ? outcome.info : null;

  function toggleDay(day: number) {
    onTouch("workdays");
    set("workdays", draft.workdays.includes(day) ? draft.workdays.filter((d) => d !== day) : [...draft.workdays, day]);
  }

  return (
    <section aria-labelledby="settings-title" className="card">
      {/* Focusable for the App: after "Alle Daten löschen" and for the links from the calculator. */}
      <h2 id="settings-title" tabIndex={-1}>
        {t.settings.title}
      </h2>
      <p className="muted">{t.settings.intro}</p>

      <fieldset className="segmented wide">
        <legend>{t.settings.modeLegend}</legend>
        {(["monthly", "yearly"] as IncomeMode[]).map((mode) => (
          <label key={mode}>
            <input
              type="radio"
              name="mode"
              value={mode}
              checked={draft.mode === mode}
              onChange={() => set("mode", mode)}
            />
            <span>{mode === "monthly" ? t.settings.monthly : t.settings.yearly}</span>
          </label>
        ))}
      </fieldset>

      <div className="field">
        <label htmlFor="net">{netLabel}</label>
        <div className="input-affix">
          <input
            id="net"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={draft.net}
            onChange={(e) => set("net", e.target.value)}
            onBlur={() => onTouch("net")}
            aria-invalid={errors.net !== undefined}
            aria-describedby="net-error"
          />
          {/* Decorative: the label already says "in Euro". */}
          <span className="affix" aria-hidden="true">
            {t.settings.netUnit}
          </span>
        </div>
        <p id="net-error" className="error">
          {errors.net}
        </p>
      </div>

      {draft.mode === "monthly" && (
        <div className="field">
          <label htmlFor="months">
            {t.settings.monthsLabel} <strong>{draft.monthsPerYear}</strong>
          </label>
          <input
            id="months"
            type="range"
            min={MIN_MONTHS}
            max={MAX_MONTHS}
            step={1}
            value={draft.monthsPerYear}
            onChange={(e) => set("monthsPerYear", Number(e.target.value))}
          />
        </div>
      )}

      {firstStart && info && (
        <div className="first-step">
          <p className="first-step-wage">{t.settings.firstStartWage(formatEuro(info.hourlyWage))}</p>
          <p className="muted">{t.settings.firstStartRest}</p>
          <button type="button" className="to-calculator" onClick={onShowCalculator}>
            {t.settings.toCalculator}
          </button>
        </div>
      )}

      <div className="field">
        <label htmlFor="weekly-hours">{t.settings.weeklyHoursLabel}</label>
        <input
          id="weekly-hours"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={draft.weeklyHours}
          onChange={(e) => set("weeklyHours", e.target.value)}
          onBlur={() => onTouch("weeklyHours")}
          aria-invalid={errors.weeklyHours !== undefined}
          aria-describedby="weekly-hours-error"
        />
        <p id="weekly-hours-error" className="error">
          {errors.weeklyHours}
        </p>
      </div>

      <fieldset className="field days" aria-describedby="workdays-error">
        <legend>{t.settings.workdaysLegend}</legend>
        <div className="day-list">
          {t.weekdays.map((day) => (
            <label key={day.value} className="day">
              <input
                type="checkbox"
                checked={draft.workdays.includes(day.value)}
                id={`workday-${day.value}`}
                onChange={() => toggleDay(day.value)}
                aria-label={day.label}
              />
              <span aria-hidden="true">{day.short}</span>
            </label>
          ))}
        </div>
        <p id="workdays-error" className="error">
          {errors.workdays}
        </p>
      </fieldset>

      <div className="field">
        <label htmlFor="vacation">{t.settings.vacationLabel}</label>
        <input
          id="vacation"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={draft.vacationDays}
          onChange={(e) => set("vacationDays", e.target.value)}
          onBlur={() => onTouch("vacationDays")}
          aria-invalid={errors.vacationDays !== undefined}
          aria-describedby="vacation-error"
        />
        <p id="vacation-error" className="error">
          {errors.vacationDays}
        </p>
      </div>

      <div className="field">
        <label htmlFor="state">{t.settings.stateLabel}</label>
        <select
          id="state"
          value={draft.state}
          onChange={(e) => {
            onTouch("state");
            set("state", e.target.value as StateCode);
          }}
        >
          {STATE_CODES.map((code) => (
            <option key={code} value={code}>
              {STATE_NAMES[code]}
            </option>
          ))}
        </select>
      </div>

      {info && (
        <div className="summary" aria-live="polite">
          <h3>{t.settings.summaryTitle(info.year)}</h3>
          {/* Set like a receipt: one row per pair, the dotted leader is drawn by CSS, the net hourly wage is the total. */}
          <dl className="receipt">
            <div>
              <dt>{t.settings.annualNet}</dt>
              <dd>{formatEuro(info.annualNet)}</dd>
            </div>
            <div>
              <dt>{t.settings.workingDaysPerYear}</dt>
              <dd>{info.workingDaysPerYear}</dd>
            </div>
            <div>
              <dt>{t.settings.hoursPerDay}</dt>
              <dd>{formatHoursPerDay(info.hoursPerDay)}</dd>
            </div>
            <div className="receipt-total">
              <dt>{t.settings.hourlyWage}</dt>
              <dd>{formatEuro(info.hourlyWage)}</dd>
            </div>
          </dl>
          <details>
            <summary>{t.settings.holidaysSummary(info.allHolidays.length, info.holidaysOnWorkdays.length)}</summary>
            <ul className="holidays">
              {info.allHolidays.map((h) => (
                <li key={`${h.name}-${h.date.getTime()}`} className={h.onWorkday ? undefined : "off-day"}>
                  {t.settings.holidayLine(formatHolidayDate(h.date), h.name)}
                  {!h.onWorkday && <span className="note">{t.settings.holidayOffDay}</span>}
                </li>
              ))}
            </ul>
          </details>
        </div>
      )}
      {!info &&
        // Says why summary and button are missing. Not in the Erststart, which has its own line below the net salary.
        !firstStart &&
        !outcome.ok && (
          <p className="pending">{t.settings.pending(t.settings.fieldNames[firstInvalidField(outcome.errors)])}</p>
        )}
      {revert.possible && (
        <p className="revert-line">
          {t.settings.revertSaved}{" "}
          <button type="button" className="text-link" onClick={revert.onRevert}>
            {t.settings.revertLink}
          </button>
        </p>
      )}
      {/* Always rendered, so screen readers pick up the message when it appears. */}
      <p className="revert-line" role="status">
        {revert.done ? t.settings.reverted : ""}
      </p>
      {info && (
        <button type="button" className="to-calculator" onClick={onShowCalculator}>
          {t.settings.toCalculator}
        </button>
      )}
    </section>
  );
}

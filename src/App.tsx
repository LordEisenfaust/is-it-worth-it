import { useEffect, useMemo, useReducer, useState } from "react";
import { AppFooter } from "./components/AppFooter";
import { Calculator } from "./components/Calculator";
import { DELETE_BUTTON_ID, PrivacyPanel } from "./components/PrivacyPanel";
import { FIELD_INPUT_IDS, SettingsForm } from "./components/SettingsForm";
import { ThemeToggle } from "./components/ThemeToggle";
import { t } from "./i18n";
import { appReducer, canRevert, canUndoReset, initAppState, type View } from "./lib/appState";
import { loadPreferences, resetPreferences, savePreferences } from "./lib/preferences";
import { evaluateSettings, visibleErrors } from "./lib/settings";
import { applyTheme } from "./lib/theme";

const currentYear = () => new Date().getFullYear();

export function App() {
  const [state, dispatch] = useReducer(appReducer, undefined, () => initAppState(loadPreferences(), currentYear()));
  const { draft, theme, view, touched, firstStart } = state;

  useEffect(() => savePreferences({ draft, theme }), [draft, theme]);
  useEffect(() => applyTheme(theme, document.documentElement), [theme]);

  const year = currentYear();
  const outcome = useMemo(() => evaluateSettings(draft, year), [draft, year]);
  const errors = useMemo(() => visibleErrors(outcome, touched), [outcome, touched]);

  // Set by "Änderungen zurücksetzen" for the status line; any later change or switch of the view clears it.
  const [reverted, setReverted] = useState(false);
  const showView = (next: View) => {
    dispatch({ type: "showView", view: next });
    setReverted(false);
  };

  // Counts the switches to the calculator, so the Rechner can focus its amount field after each one.
  const [calculatorFocus, setCalculatorFocus] = useState(0);
  const showCalculator = () => {
    showView("calculator");
    setCalculatorFocus((n) => n + 1);
  };

  // An element in the settings to focus once it is rendered (it may only appear with the switch of the view).
  const [focusTarget, setFocusTarget] = useState<string | null>(null);
  useEffect(() => {
    if (focusTarget === null) return;
    document.getElementById(focusTarget)?.focus();
    setFocusTarget(null);
  }, [focusTarget]);
  // A heading, or the input of a field that keeps the Gehaltsdaten from being usable.
  const showSettings = (target: string) => {
    showView("settings");
    setFocusTarget(target);
  };

  // resetPreferences clears the storage and hands back the fresh defaults for the App-Zustand, which keeps the
  // Löschstand in memory for "Rückgängig". The delete button disappears with the data (Erststart again), so the
  // focus moves to the top of the now empty form.
  const deleteEverything = () => {
    dispatch({ type: "reset", preferences: resetPreferences() });
    setReverted(false);
    setFocusTarget("settings-title");
  };

  // Gehaltsdaten and Darstellung come back (and are saved again); the user carries on at the delete button.
  const undoDelete = () => {
    dispatch({ type: "undoReset" });
    setFocusTarget(DELETE_BUTTON_ID);
  };

  // The draft is back to the Stand beim Betreten (and saved as always); the focus goes to the top of the form.
  const revertDraft = () => {
    dispatch({ type: "revertDraft" });
    setReverted(true);
    setFocusTarget("settings-title");
  };

  return (
    <>
      <header className="app-header">
        <h1>{t.app.title}</h1>
        <p className="muted">{t.app.tagline}</p>
      </header>

      <nav className="view-nav" aria-label={t.app.navLabel}>
        <button
          type="button"
          className="view-tab"
          aria-current={view === "calculator" ? "page" : undefined}
          onClick={showCalculator}
        >
          {t.app.navCalculator}
        </button>
        <button
          type="button"
          className="view-tab"
          aria-current={view === "settings" ? "page" : undefined}
          onClick={() => showView("settings")}
        >
          {t.app.navSettings}
        </button>
      </nav>

      <main>
        {/* Kept mounted (just hidden) so the entered amount survives a visit to the settings. */}
        <div hidden={view !== "calculator"}>
          <Calculator
            focusRequest={calculatorFocus}
            outcome={outcome}
            onShowSettings={(field) => showSettings(field ? FIELD_INPUT_IDS[field] : "settings-title")}
          />
        </div>
        {view === "settings" && (
          <div id="settings-panel">
            <SettingsForm
              draft={draft}
              outcome={outcome}
              errors={errors}
              onChange={(edited) => {
                dispatch({ type: "editDraft", draft: edited });
                setReverted(false);
              }}
              onTouch={(input) => dispatch({ type: "touch", input })}
              onShowCalculator={showCalculator}
              firstStart={firstStart}
              canRevert={canRevert(state)}
              reverted={reverted}
              onRevert={revertDraft}
            />
            {/* Erststart: only what leads to the first verdict, plus the promise that the salary stays here. */}
            {!firstStart && (
              <section aria-labelledby="theme-title" className="card">
                <h2 id="theme-title">{t.theme.legend}</h2>
                <ThemeToggle value={theme} onChange={(choice) => dispatch({ type: "chooseTheme", theme: choice })} />
              </section>
            )}
            <PrivacyPanel
              onDeleteAll={deleteEverything}
              canDelete={!firstStart}
              canUndo={canUndoReset(state)}
              onUndo={undoDelete}
              onUndoExpired={() => dispatch({ type: "dropUndo" })}
            />
          </div>
        )}
      </main>
      <AppFooter showPrivacyNote={view === "calculator"} onShowPrivacy={() => showSettings("privacy-title")} />
    </>
  );
}

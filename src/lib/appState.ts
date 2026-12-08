import type { Preferences } from "./preferences";
import { ALL_INPUTS, evaluateSettings, isDefaultDraft, type SettingsDraft, type SettingsInput } from "./settings";
import type { ThemeChoice } from "./theme";

/** The two views of the app; the calculator stays mounted while the settings are shown. */
export type View = "calculator" | "settings";

/** What the app holds while it is open (the App-Zustand); the evaluation is derived from it, not kept in it. */
export interface AppState {
  draft: SettingsDraft;
  theme: ThemeChoice;
  view: View;
  touched: ReadonlySet<SettingsInput>;
  /**
   * The Erststart: from a start without usable Gehaltsdaten (or after "Alle Daten löschen") until the first
   * switch to the calculator. The settings then show only what is needed to get there.
   */
  firstStart: boolean;
}

/**
 * The start from the loaded data: the settings (as Erststart) while the Gehaltsdaten are not usable in `year`,
 * otherwise the calculator. With the user's own data everything counts as touched, so their errors show at once.
 */
export function initAppState({ draft, theme }: Preferences, year: number): AppState {
  const usable = evaluateSettings(draft, year).ok;
  return {
    draft,
    theme,
    view: usable ? "calculator" : "settings",
    touched: new Set(isDefaultDraft(draft) ? [] : ALL_INPUTS),
    firstStart: !usable,
  };
}

export type AppAction =
  | { type: "editDraft"; draft: SettingsDraft }
  | { type: "touch"; input: SettingsInput }
  | { type: "chooseTheme"; theme: ThemeChoice }
  | { type: "showView"; view: View }
  /** "Alle Daten löschen": `preferences` are the fresh defaults from `resetPreferences`, which clears the storage. */
  | { type: "reset"; preferences: Preferences };

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "editDraft":
      return { ...state, draft: action.draft };
    case "touch":
      return state.touched.has(action.input) ? state : { ...state, touched: new Set([...state.touched, action.input]) };
    case "chooseTheme":
      return { ...state, theme: action.theme };
    case "showView":
      // Reaching the calculator ends the Erststart, whichever way (button or navigation).
      return { ...state, view: action.view, firstStart: state.firstStart && action.view !== "calculator" };
    case "reset":
      // Like a first visit, but the user stays where the delete button is.
      return {
        ...state,
        draft: action.preferences.draft,
        theme: action.preferences.theme,
        touched: new Set(),
        firstStart: true,
      };
  }
}

import type { Preferences } from "./preferences";
import {
  ALL_INPUTS,
  evaluateSettings,
  isDefaultDraft,
  sameDraft,
  type SettingsDraft,
  type SettingsInput,
} from "./settings";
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
  /**
   * The Stand beim Betreten: the draft as it was when the settings were entered (not in the Erststart), so
   * "Änderungen zurücksetzen" can go back to it. Dropped on the switch to the calculator, which confirms the draft.
   */
  entryDraft?: SettingsDraft;
  /**
   * Just reverted by "Änderungen zurücksetzen": the status line says so until the next edit, touch, choice of
   * theme, switch of view or deletion.
   */
  reverted: boolean;
  /**
   * The Löschstand: what "Alle Daten löschen" removed, kept only in memory so the deletion can be undone for a
   * moment. Dropped by the undo, by its timeout, by any edit of the draft, a choice of theme and any switch of view
   * (not by tapping the view already shown).
   */
  deleted?: DeletedState;
}

/** The part of the App-Zustand that "Alle Daten löschen" takes away and "Löschen rückgängig" brings back. */
export type DeletedState = Pick<AppState, "draft" | "theme" | "touched" | "entryDraft">;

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
    reverted: false,
  };
}

export type AppAction =
  | { type: "editDraft"; draft: SettingsDraft }
  | { type: "touch"; input: SettingsInput }
  | { type: "chooseTheme"; theme: ThemeChoice }
  | { type: "showView"; view: View }
  /** "Änderungen zurücksetzen": back to the Stand beim Betreten; a no-op without one. */
  | { type: "revertDraft" }
  /** "Alle Daten löschen": `preferences` are the fresh defaults from `resetPreferences`, which clears the storage. */
  | { type: "deleteAll"; preferences: Preferences }
  /** "Löschen rückgängig": back to the Löschstand, Erststart over; a no-op without one. */
  | { type: "undoDelete" }
  /** The time for "Rückgängig" is up: the deletion becomes final. */
  | { type: "expireUndo" };

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "editDraft":
      return { ...state, draft: action.draft, reverted: false, deleted: undefined };
    case "touch":
      return state.touched.has(action.input)
        ? { ...state, reverted: false }
        : { ...state, touched: new Set([...state.touched, action.input]), reverted: false };
    case "chooseTheme":
      return { ...state, theme: action.theme, reverted: false, deleted: undefined };
    case "showView": {
      // Tapping the view already shown is no switch: Stand beim Betreten, Löschstand and status line stay.
      if (action.view === state.view) return state;
      // Reaching the calculator ends the Erststart, whichever way (button or navigation).
      const firstStart = state.firstStart && action.view !== "calculator";
      return {
        ...state,
        view: action.view,
        firstStart,
        entryDraft: entryDraftFor(state, action.view, firstStart),
        reverted: false,
        deleted: undefined,
      };
    }
    case "revertDraft":
      return state.entryDraft ? { ...state, draft: state.entryDraft, reverted: true } : state;
    case "deleteAll":
      // Like a first visit, but the user stays where the delete button is.
      return {
        ...state,
        entryDraft: undefined,
        draft: action.preferences.draft,
        theme: action.preferences.theme,
        touched: new Set(),
        firstStart: true,
        reverted: false,
        deleted: { draft: state.draft, theme: state.theme, touched: state.touched, entryDraft: state.entryDraft },
      };
    case "undoDelete":
      return state.deleted ? { ...state, ...state.deleted, firstStart: false, deleted: undefined } : state;
    case "expireUndo":
      return state.deleted ? { ...state, deleted: undefined } : state;
  }
}

/** Remembered on entering the settings, never in the Erststart, dropped on leaving them. */
function entryDraftFor(state: AppState, view: View, firstStart: boolean): SettingsDraft | undefined {
  return view === "settings" && !firstStart ? state.draft : undefined;
}

/** Whether "Änderungen zurücksetzen" has something to do: the draft differs from the Stand beim Betreten. */
export function canRevert(state: AppState): boolean {
  return state.entryDraft !== undefined && !sameDraft(state.draft, state.entryDraft);
}

/** Whether "Rückgängig" is offered: right after "Alle Daten löschen", until the deletion becomes final. */
export function canUndoDelete(state: AppState): boolean {
  return state.deleted !== undefined;
}

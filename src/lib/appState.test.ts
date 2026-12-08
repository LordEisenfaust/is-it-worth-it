import { describe, expect, it } from "vitest";
import { appReducer, canRevert, canUndoDelete, initAppState, type AppState } from "./appState";
import { defaultDraft, type SettingsDraft } from "./settings";

/** Every touchable input, sorted; written out so a shrinking ALL_INPUTS would show. */
const everyInput = ["monthsPerYear", "net", "state", "vacationDays", "weeklyHours", "workdays"];

/** Own, usable Gehaltsdaten: the defaults plus a net salary. */
const own: SettingsDraft = { ...defaultDraft, net: "3000" };

describe("initAppState", () => {
  it("startet ohne eigene Daten in den Einstellungen, nichts berührt", () => {
    const state = initAppState({ draft: defaultDraft, theme: "system" }, 2026);
    expect(state.view).toBe("settings");
    expect([...state.touched]).toEqual([]);
    expect(state.draft).toEqual(defaultDraft);
    expect(state.theme).toBe("system");
    expect(state.firstStart).toBe(true);
  });

  it("startet mit eigenen, nutzbaren Daten im Rechner, alles berührt", () => {
    const state = initAppState({ draft: own, theme: "dark" }, 2026);
    expect(state.view).toBe("calculator");
    expect([...state.touched].sort()).toEqual(everyInput);
    expect(state.theme).toBe("dark");
    expect(state.firstStart).toBe(false);
  });

  it("startet mit eigenen, nicht nutzbaren Daten in den Einstellungen, alles berührt", () => {
    const state = initAppState({ draft: { ...own, workdays: [] }, theme: "system" }, 2026);
    expect(state.view).toBe("settings");
    expect([...state.touched].sort()).toEqual(everyInput);
    expect(state.firstStart).toBe(true);
  });
});

describe("appReducer", () => {
  /** While the app is open: own data, calculator shown, net and weekly hours touched. */
  const running: AppState = {
    draft: own,
    theme: "dark",
    view: "calculator",
    touched: new Set(["net", "weeklyHours"]),
    firstStart: false,
    reverted: false,
  };

  it("„Alle Daten löschen“ übernimmt die frischen Werte, nichts berührt, Ansicht bleibt", () => {
    const state = appReducer(running, { type: "deleteAll", preferences: { draft: defaultDraft, theme: "system" } });
    expect(state.draft).toEqual(defaultDraft);
    expect(state.theme).toBe("system");
    expect([...state.touched]).toEqual([]);
    expect(state.view).toBe("calculator");
    expect(state.firstStart).toBe(true);
  });

  it("Erststart endet mit dem ersten Wechsel in den Rechner, nicht mit dem Wechsel in die Einstellungen", () => {
    const first: AppState = { ...running, view: "settings", firstStart: true };
    expect(appReducer(first, { type: "showView", view: "settings" }).firstStart).toBe(true);
    const calculator = appReducer(first, { type: "showView", view: "calculator" });
    expect(calculator.firstStart).toBe(false);
    expect(appReducer(calculator, { type: "showView", view: "settings" }).firstStart).toBe(false);
  });

  it("Entwurf ändern lässt die berührten Eingaben stehen", () => {
    const edited = { ...own, net: "3500" };
    const state = appReducer(running, { type: "editDraft", draft: edited });
    expect(state.draft).toEqual(edited);
    expect([...state.touched]).toEqual(["net", "weeklyHours"]);
  });

  it("Berühren fügt genau eine Eingabe hinzu", () => {
    const state = appReducer(running, { type: "touch", input: "state" });
    expect([...state.touched]).toEqual(["net", "weeklyHours", "state"]);
    expect([...appReducer(state, { type: "touch", input: "state" }).touched]).toEqual(["net", "weeklyHours", "state"]);
    expect([...running.touched]).toEqual(["net", "weeklyHours"]);
  });

  describe("Änderungen zurücksetzen", () => {
    /** In the settings, entered from the calculator with `own` as the Stand beim Betreten. */
    const entered = () => appReducer(running, { type: "showView", view: "settings" });
    const withoutMonday: SettingsDraft = { ...own, workdays: [2, 3, 4, 5] };

    it("ohne Änderung gibt es nichts zurückzusetzen", () => {
      expect(canRevert(entered())).toBe(false);
      expect(canRevert(running)).toBe(false);
    });

    it("eine Änderung lässt sich zurücksetzen, der Entwurf ist danach der Stand beim Betreten", () => {
      const edited = appReducer(entered(), { type: "editDraft", draft: withoutMonday });
      expect(canRevert(edited)).toBe(true);
      const reverted = appReducer(edited, { type: "revertDraft" });
      expect(reverted.draft).toEqual(own);
      expect(reverted.view).toBe("settings");
      expect(canRevert(reverted)).toBe(false);
      // The same edit again offers the revert again.
      expect(canRevert(appReducer(reverted, { type: "editDraft", draft: withoutMonday }))).toBe(true);
    });

    it("wer von Hand zum alten Stand zurückkehrt, hat nichts zurückzusetzen, auch bei anderer Wochentag-Reihenfolge", () => {
      const edited = appReducer(entered(), { type: "editDraft", draft: withoutMonday });
      const back = appReducer(edited, { type: "editDraft", draft: { ...own, workdays: [2, 3, 4, 5, 1] } });
      expect(canRevert(back)).toBe(false);
    });

    it("„Zurückgesetzt“ gilt bis zur nächsten Änderung, Darstellung, Berührung, Ansicht oder Löschen", () => {
      const reverted = appReducer(appReducer(entered(), { type: "editDraft", draft: withoutMonday }), {
        type: "revertDraft",
      });
      expect(reverted.reverted).toBe(true);
      const ends = [
        appReducer(reverted, { type: "editDraft", draft: withoutMonday }),
        appReducer(reverted, { type: "chooseTheme", theme: "light" }),
        appReducer(reverted, { type: "touch", input: "state" }),
        appReducer(reverted, { type: "showView", view: "calculator" }),
        appReducer(reverted, { type: "deleteAll", preferences: { draft: defaultDraft, theme: "system" } }),
      ];
      for (const state of ends) expect(state.reverted).toBe(false);
    });

    it("ohne Stand beim Betreten meldet Zurücksetzen nichts", () => {
      expect(appReducer(running, { type: "revertDraft" }).reverted).toBe(false);
    });

    it("auch ungültige Gehaltsdaten lassen sich zurücksetzen", () => {
      const broken = appReducer(entered(), { type: "editDraft", draft: { ...own, weeklyHours: "" } });
      expect(canRevert(broken)).toBe(true);
      expect(appReducer(broken, { type: "revertDraft" }).draft).toEqual(own);
    });

    it("nach Rechner und zurück ist der neue Stand der Ausgangspunkt", () => {
      const edited = appReducer(entered(), { type: "editDraft", draft: withoutMonday });
      const confirmed = appReducer(edited, { type: "showView", view: "calculator" });
      expect(canRevert(confirmed)).toBe(false);
      const again = appReducer(confirmed, { type: "showView", view: "settings" });
      expect(canRevert(again)).toBe(false);
      expect(appReducer(again, { type: "revertDraft" }).draft).toEqual(withoutMonday);
    });

    it("ein erneuter Tipp auf „Einstellungen“ verschiebt den Stand beim Betreten nicht", () => {
      const edited = appReducer(entered(), { type: "editDraft", draft: withoutMonday });
      const tappedAgain = appReducer(edited, { type: "showView", view: "settings" });
      expect(appReducer(tappedAgain, { type: "revertDraft" }).draft).toEqual(own);
    });

    it("im Erststart gibt es nie etwas zurückzusetzen", () => {
      const first: AppState = { ...running, view: "settings", firstStart: true };
      const edited = appReducer(appReducer(first, { type: "showView", view: "settings" }), {
        type: "editDraft",
        draft: withoutMonday,
      });
      expect(canRevert(edited)).toBe(false);
      expect(appReducer(edited, { type: "revertDraft" }).draft).toEqual(withoutMonday);
    });

    it("„Alle Daten löschen“ beginnt den Erststart ohne Stand beim Betreten", () => {
      const edited = appReducer(entered(), { type: "editDraft", draft: withoutMonday });
      const deleted = appReducer(edited, { type: "deleteAll", preferences: { draft: defaultDraft, theme: "system" } });
      expect(canRevert(appReducer(deleted, { type: "editDraft", draft: own }))).toBe(false);
    });
  });
  describe("Löschen rückgängig", () => {
    const fresh = { draft: defaultDraft, theme: "system" as const };
    /** Deleted from the settings, with `own` as draft and Stand beim Betreten. */
    const deleted = () =>
      appReducer(appReducer(running, { type: "showView", view: "settings" }), { type: "deleteAll", preferences: fresh });

    it("ohne Löschen gibt es nichts rückgängig zu machen", () => {
      expect(canUndoDelete(running)).toBe(false);
    });

    it("Löschen legt den Löschstand an", () => {
      expect(canUndoDelete(deleted())).toBe(true);
    });

    it("Rückgängig stellt Entwurf, Darstellung und berührte Eingaben her und beendet den Erststart", () => {
      const undone = appReducer(deleted(), { type: "undoDelete" });
      expect(undone.draft).toEqual(own);
      expect(undone.theme).toBe("dark");
      expect([...undone.touched]).toEqual(["net", "weeklyHours"]);
      expect(undone.firstStart).toBe(false);
      expect(undone.view).toBe("settings");
      expect(canUndoDelete(undone)).toBe(false);
    });

    it("nach Rückgängig lassen sich spätere Änderungen wieder zurücksetzen wie vor dem Löschen", () => {
      const undone = appReducer(deleted(), { type: "undoDelete" });
      const edited = appReducer(undone, { type: "editDraft", draft: { ...own, net: "1" } });
      expect(appReducer(edited, { type: "revertDraft" }).draft).toEqual(own);
    });

    it("ein erneuter Tipp auf die gezeigte Ansicht lässt Löschstand und Stand beim Betreten stehen", () => {
      const edited = appReducer(appReducer(running, { type: "showView", view: "settings" }), {
        type: "editDraft",
        draft: { ...own, net: "1" },
      });
      const tappedAgain = appReducer(
        appReducer(edited, { type: "deleteAll", preferences: fresh }),
        { type: "showView", view: "settings" },
      );
      expect(canUndoDelete(tappedAgain)).toBe(true);
      const undone = appReducer(tappedAgain, { type: "undoDelete" });
      expect(undone.draft).toEqual({ ...own, net: "1" });
      expect(appReducer(undone, { type: "revertDraft" }).draft).toEqual(own);
    });

    it("Bearbeiten, Darstellung wählen, Ansichtswechsel und Verwerfen machen das Löschen endgültig", () => {
      const ends = [
        appReducer(deleted(), { type: "editDraft", draft: own }),
        appReducer(deleted(), { type: "chooseTheme", theme: "light" }),
        appReducer(deleted(), { type: "showView", view: "calculator" }),
        appReducer(deleted(), { type: "expireUndo" }),
      ];
      for (const state of ends) {
        expect(canUndoDelete(state)).toBe(false);
        expect(appReducer(state, { type: "undoDelete" })).toBe(state);
      }
    });
  });
});

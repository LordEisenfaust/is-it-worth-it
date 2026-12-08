import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { t } from "../i18n";

/** How long "Rückgängig" is offered after deleting, unless it has the keyboard focus. */
const UNDO_MS = 10_000;

/** The id of the delete button, which gets the focus back after "Rückgängig". */
export const DELETE_BUTTON_ID = "delete-all";

/** The id of "Rückgängig", which gets the focus right after deleting. */
export const UNDO_BUTTON_ID = "undo-delete";

interface Props {
  onDeleteAll: () => void;
  /** False in the Erststart: nothing worth deleting yet, so only the promise is shown. */
  canDelete: boolean;
  /** Right after deleting: "Alles gelöscht." with "Rückgängig" in place of the delete button. */
  canUndo: boolean;
  onUndo: () => void;
  /** The time for the undo is up: the deletion becomes final. */
  onUndoExpired: () => void;
  /** "Rückgängig" goes away while it has the focus; the focus must go somewhere other than the page. */
  onUndoFocusLost: () => void;
}

export function PrivacyPanel({ onDeleteAll, canDelete, canUndo, onUndo, onUndoExpired, onUndoFocusLost }: Props) {
  return (
    <section aria-labelledby="privacy-title" className="card">
      {/* Focusable for the link in the footer, which opens the settings right here. */}
      <h2 id="privacy-title" tabIndex={-1}>
        {t.privacy.title}
      </h2>
      <p>{t.privacy.text}</p>
      {canDelete && (
        <button type="button" id={DELETE_BUTTON_ID} className="danger" onClick={onDeleteAll}>
          {t.privacy.deleteButton}
        </button>
      )}
      <div className="undo-line">
        {/* Always rendered, so screen readers announce the text when it appears. */}
        <p role="status">{canUndo ? t.privacy.deleted : ""}</p>
        {canUndo && <UndoButton onUndo={onUndo} onExpired={onUndoExpired} onFocusLost={onUndoFocusLost} />}
      </div>
    </section>
  );
}

interface UndoProps {
  onUndo: () => void;
  onExpired: () => void;
  onFocusLost: () => void;
}

/**
 * "Rückgängig" for UNDO_MS. The time stands still while the button has the keyboard focus (`:focus-visible`), so
 * keyboard and screen reader users get as long as they need; for a mouse or touch user, whose focus lands here
 * just as well, it still runs out.
 */
function UndoButton({ onUndo, onExpired, onFocusLost }: UndoProps) {
  const button = useRef<HTMLButtonElement>(null);
  const remaining = useRef(UNDO_MS);
  const callbacks = useRef({ onExpired, onFocusLost });
  callbacks.current = { onExpired, onFocusLost };
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const started = Date.now();
    const timer = setTimeout(() => callbacks.current.onExpired(), remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current = Math.max(0, remaining.current - (Date.now() - started));
    };
  }, [paused]);

  // Runs before the button leaves the page, while it may still hold the focus.
  useLayoutEffect(() => {
    const node = button.current;
    return () => {
      if (node !== null && node === document.activeElement) callbacks.current.onFocusLost();
    };
  }, []);

  return (
    <button
      ref={button}
      type="button"
      id={UNDO_BUTTON_ID}
      onClick={onUndo}
      onFocus={(event) => setPaused(event.currentTarget.matches(":focus-visible"))}
      // A key pressed here makes it a keyboard focus after all.
      onKeyDown={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {t.privacy.undoButton}
    </button>
  );
}

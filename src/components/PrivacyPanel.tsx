import { useEffect, useRef, useState } from "react";
import { t } from "../i18n";

/** How long "Rückgängig" is offered after deleting, unless it has the focus. */
export const UNDO_MS = 10_000;

/** The id of the delete button, which gets the focus back after "Rückgängig". */
export const DELETE_BUTTON_ID = "delete-all";

interface Props {
  onDeleteAll: () => void;
  /** False in the Erststart: nothing worth deleting yet, so only the promise is shown. */
  canDelete: boolean;
  /** Right after deleting: "Alles gelöscht." with "Rückgängig" in place of the delete button. */
  canUndo: boolean;
  onUndo: () => void;
  /** The time for the undo is up: the deletion becomes final. */
  onUndoExpired: () => void;
}

export function PrivacyPanel({ onDeleteAll, canDelete, canUndo, onUndo, onUndoExpired }: Props) {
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
        {canUndo && <UndoButton onUndo={onUndo} onExpired={onUndoExpired} />}
      </div>
    </section>
  );
}

/** "Rückgängig" for UNDO_MS; the time stands still while the button has the focus. */
function UndoButton({ onUndo, onExpired }: { onUndo: () => void; onExpired: () => void }) {
  const remaining = useRef(UNDO_MS);
  const expired = useRef(onExpired);
  expired.current = onExpired;
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const started = Date.now();
    const timer = setTimeout(() => expired.current(), remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current = Math.max(0, remaining.current - (Date.now() - started));
    };
  }, [paused]);

  return (
    <button type="button" onClick={onUndo} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {t.privacy.undoButton}
    </button>
  );
}

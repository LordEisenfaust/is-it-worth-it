import { t } from "../i18n";

interface Props {
  onDeleteAll: () => void;
  /** False in the Erststart: nothing worth deleting yet, so only the promise is shown. */
  canDelete: boolean;
}

export function PrivacyPanel({ onDeleteAll, canDelete }: Props) {
  function confirmAndDelete() {
    if (window.confirm(t.privacy.deleteConfirm)) {
      onDeleteAll();
    }
  }

  return (
    <section aria-labelledby="privacy-title" className="card">
      {/* Focusable for the link in the footer, which opens the settings right here. */}
      <h2 id="privacy-title" tabIndex={-1}>
        {t.privacy.title}
      </h2>
      <p>{t.privacy.text}</p>
      {canDelete && (
        <button type="button" className="danger" onClick={confirmAndDelete}>
          {t.privacy.deleteButton}
        </button>
      )}
    </section>
  );
}

import { X } from 'lucide-react';

/** Consistent, reachable close action for Android bottom sheets. */
export default function ModalHeader({
  title,
  onBack,
  actionLabel,
  onAction,
  actionType = 'button',
  actionDisabled = false,
  className = '',
}) {
  return (
    <header className={`mb-4 ${className}`}>
      <div className={`grid gap-3 ${actionLabel ? 'grid-cols-2' : 'grid-cols-1'}`}>
        <button
          type="button"
          onClick={onBack}
          aria-label="Cancelar e voltar"
          className="btn-quiet min-h-12"
        >
          <X size={18} /> Cancelar
        </button>
        {actionLabel && (
          <button
            type={actionType}
            onClick={onAction}
            disabled={actionDisabled}
            className="btn-primary min-h-12"
          >
            {actionLabel}
          </button>
        )}
      </div>
      <h2 className="mt-3 font-chapter text-xl font-semibold text-ink-900 dark:text-ink-50">
        {title}
      </h2>
    </header>
  );
}

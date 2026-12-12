import { formatCurrency } from '../../utils/formatCurrency.js';

const TONES = {
  neutral: { text: 'text-ink-900 dark:text-ink-50', badge: 'text-ink-500 dark:text-ink-100' },
  positive: { text: 'text-ledger-600 dark:text-ledger-400', badge: 'text-ledger-600 dark:text-ledger-400' },
  negative: { text: 'text-signal-500 dark:text-signal-400', badge: 'text-signal-500 dark:text-signal-400' },
  pending: { text: 'text-pending-600 dark:text-pending-400', badge: 'text-pending-600 dark:text-pending-400' },
};

/** A small stat tile (label + money value + optional icon badge/hint) used across summary rows. */
export default function IndicatorCard({ label, value, tone = 'neutral', hint, icon: Icon, emphasis = false }) {
  const t = TONES[tone];
  return (
    <div className="ledger-card bg-white dark:bg-ink-700 rounded-card transition-shadow overflow-hidden p-2.5 sm:p-4 md:p-5 flex min-w-0 flex-col items-center gap-1 sm:gap-2 text-center">
      <div className="relative flex min-h-10 w-full items-center justify-center px-5 sm:min-h-8 sm:px-7">
        <span className="chapter-label max-w-full leading-tight text-ink-500 dark:text-ink-300">{label}</span>
        {Icon && (
          <span className={`absolute right-0 flex shrink-0 items-center justify-center ${t.badge}`}>
            <Icon size={11} strokeWidth={2} className="sm:hidden" />
            <Icon size={14} strokeWidth={2} className="hidden sm:block md:w-4 md:h-4" />
          </span>
        )}
      </div>
      <span className={`money w-full whitespace-nowrap text-center font-semibold leading-tight ${emphasis ? 'balance-double-underline w-auto px-1 text-[clamp(1.05rem,4.6vw,1.6rem)]' : 'text-[clamp(0.875rem,4vw,1.35rem)]'} ${t.text}`}>
        {formatCurrency(value)}
      </span>
      {hint && <span className="max-w-full text-[11px] leading-tight text-ink-300 sm:text-xs md:text-sm">{hint}</span>}
    </div>
  );
}

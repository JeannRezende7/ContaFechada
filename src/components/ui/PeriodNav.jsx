import { ChevronLeft, ChevronRight, BookOpen, Calendar } from 'lucide-react';
import { PERIOD_TYPES, shiftAnchor, formatPeriodLabel } from '../../utils/periodRange.js';
import { isSaneISODate } from '../../utils/formatDate.js';

/**
 * Period-type switcher (Dia/Semana/Mês/Ano/Período) + prev/next navigator for
 * the anchor date — 'Período' swaps the arrows for a manual date range.
 */
export default function PeriodNav({ periodType, anchor, customRange, onChangePeriodType, onChangeAnchor, onChangeCustomRange }) {
  return (
    <div className="mb-4">
      <div className="flex gap-1 border-b-2 border-ink-100 px-1 dark:border-ink-700 mb-2">
        {PERIOD_TYPES.map((opt) => (
          <button
            key={opt.key}
            type="button"
            onClick={() => onChangePeriodType(opt.key)}
            className={`flex-1 rounded-t-lg py-2 text-sm font-medium transition-colors ${
              periodType === opt.key
                ? 'bg-white text-ink-900 shadow-card dark:bg-ink-700 dark:text-ink-50'
                : 'text-ink-500 hover:bg-white/60 dark:text-ink-100 dark:hover:bg-ink-700/60'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {periodType === 'periodo' ? (
        <div className="ledger-card flex items-center gap-2 bg-white dark:bg-ink-700 rounded-card px-3 py-2 md:py-3">
          <div className="flex-1 min-w-0">
            <label className="block text-xs text-ink-300 mb-0.5">De</label>
            <input
              type="date"
              min="1900-01-01"
              max="2100-12-31"
              value={customRange?.de ?? ''}
              onChange={(e) => isSaneISODate(e.target.value) && onChangeCustomRange({ ...customRange, de: e.target.value })}
              className="[color-scheme:light] dark:[color-scheme:dark] w-full min-w-0 text-sm md:text-base bg-white dark:bg-ink-900 text-ink-900 dark:text-ink-50 rounded-lg border border-ink-100 dark:border-ink-700 px-2 py-1.5"
            />
          </div>
          <span className="text-ink-300 text-sm mt-4">–</span>
          <div className="flex-1 min-w-0">
            <label className="block text-xs text-ink-300 mb-0.5">Até</label>
            <input
              type="date"
              min="1900-01-01"
              max="2100-12-31"
              value={customRange?.ate ?? ''}
              onChange={(e) => isSaneISODate(e.target.value) && onChangeCustomRange({ ...customRange, ate: e.target.value })}
              className="[color-scheme:light] dark:[color-scheme:dark] w-full min-w-0 text-sm md:text-base bg-white dark:bg-ink-900 text-ink-900 dark:text-ink-50 rounded-lg border border-ink-100 dark:border-ink-700 px-2 py-1.5"
            />
          </div>
        </div>
      ) : (
        <div className="ledger-card relative flex items-center justify-between overflow-hidden bg-white dark:bg-ink-700 rounded-card px-2 py-2 md:py-3">
          <button
            type="button"
            onClick={() => onChangeAnchor(shiftAnchor(periodType, anchor, -1))}
            aria-label="Anterior"
            className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center rounded-pill text-ledger-600 hover:bg-ledger-50 dark:bg-ink-900 dark:text-ledger-400 dark:hover:bg-ink-900/70 active:scale-95 transition"
          >
            <ChevronLeft size={20} strokeWidth={1.75} className="md:w-6 md:h-6" />
          </button>
          {periodType === 'mes' ? (
            <span className="flex flex-col items-center gap-0.5 text-center">
              <span className="chapter-label flex items-center gap-1.5 text-ledger-600 dark:text-ledger-400">
                <BookOpen size={13} strokeWidth={2} aria-hidden="true" />
                Capítulo {Number(anchor.slice(5, 7))}
              </span>
              <span className="font-chapter text-base font-semibold leading-tight text-ink-900 dark:text-ink-50">
                {formatPeriodLabel(periodType, anchor, customRange)}
              </span>
            </span>
          ) : (
            <span className="flex items-center gap-2 font-chapter text-sm md:text-base font-semibold text-ink-900 dark:text-ink-50 text-center">
              <Calendar size={16} className="text-ledger-500 shrink-0 md:w-[18px] md:h-[18px]" strokeWidth={1.75} />
              {formatPeriodLabel(periodType, anchor, customRange)}
            </span>
          )}
          <button
            type="button"
            onClick={() => onChangeAnchor(shiftAnchor(periodType, anchor, 1))}
            aria-label="Próximo"
            className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center rounded-pill text-ledger-600 hover:bg-ledger-50 dark:bg-ink-900 dark:text-ledger-400 dark:hover:bg-ink-900/70 active:scale-95 transition"
          >
            <ChevronRight size={20} strokeWidth={1.75} className="md:w-6 md:h-6" />
          </button>
        </div>
      )}
    </div>
  );
}

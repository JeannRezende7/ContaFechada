import { ChevronLeft, ChevronRight, BookOpen, Calendar } from 'lucide-react';
import { PERIOD_TYPES, shiftAnchor, formatPeriodLabel } from '../../utils/periodRange.js';
import { isSaneISODate } from '../../utils/formatDate.js';

/**
 * Navegação do capítulo. O mês é o caminho normal do app simples; os outros
 * períodos ficam atrás de "Ver outro período" para não competir com a lista.
 */
export default function PeriodNav({ periodType, anchor, customRange, onChangePeriodType, onChangeAnchor, onChangeCustomRange }) {
  return (
    <div className="mb-4">
      {periodType === 'periodo' ? (
        <div className="ledger-card flex items-center gap-2 bg-white dark:bg-ink-700 rounded-card px-3 py-2 md:py-3">
          <div className="flex-1 min-w-0">
            <label className="field-label" htmlFor="periodo-de">De</label>
            <input
              id="periodo-de"
              type="date"
              min="1900-01-01"
              max="2100-12-31"
              value={customRange?.de ?? ''}
              onChange={(e) => isSaneISODate(e.target.value) && onChangeCustomRange({ ...customRange, de: e.target.value })}
              className="field [color-scheme:light] dark:[color-scheme:dark] px-2"
            />
          </div>
          <span className="text-ink-300 text-sm mt-5">–</span>
          <div className="flex-1 min-w-0">
            <label className="field-label" htmlFor="periodo-ate">Até</label>
            <input
              id="periodo-ate"
              type="date"
              min="1900-01-01"
              max="2100-12-31"
              value={customRange?.ate ?? ''}
              onChange={(e) => isSaneISODate(e.target.value) && onChangeCustomRange({ ...customRange, ate: e.target.value })}
              className="field [color-scheme:light] dark:[color-scheme:dark] px-2"
            />
          </div>
        </div>
      ) : (
        <div className="ledger-card relative flex items-center justify-between overflow-hidden bg-white dark:bg-ink-700 rounded-card px-2 py-2.5 md:py-3">
          {periodType === 'mes' && <span className="bookmark-ribbon" aria-hidden="true" />}
          <button
            type="button"
            onClick={() => onChangeAnchor(shiftAnchor(periodType, anchor, -1))}
            aria-label="Anterior"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] text-ink-500 transition-colors hover:bg-paper-dim hover:text-ink-900 dark:text-ink-100 dark:hover:bg-ink-900"
          >
            <ChevronLeft size={21} strokeWidth={1.75} />
          </button>
          {periodType === 'mes' ? (
            <span className="flex flex-col items-center gap-0.5 text-center">
              <span className="chapter-label flex items-center gap-1.5 text-ledger-600 dark:text-ledger-400">
                <BookOpen size={13} strokeWidth={2} aria-hidden="true" />
                Capítulo {Number(anchor.slice(5, 7))}
              </span>
              <span className="font-chapter text-lg font-semibold leading-tight text-ink-900 dark:text-ink-50">
                {formatPeriodLabel(periodType, anchor, customRange)}
              </span>
            </span>
          ) : (
            <span className="flex items-center gap-2 font-chapter text-base font-semibold text-ink-900 dark:text-ink-50 text-center">
              <Calendar size={16} className="text-ink-500 shrink-0" strokeWidth={1.75} />
              {formatPeriodLabel(periodType, anchor, customRange)}
            </span>
          )}
          <button
            type="button"
            onClick={() => onChangeAnchor(shiftAnchor(periodType, anchor, 1))}
            aria-label="Próximo"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] text-ink-500 transition-colors hover:bg-paper-dim hover:text-ink-900 dark:text-ink-100 dark:hover:bg-ink-900"
          >
            <ChevronRight size={21} strokeWidth={1.75} />
          </button>
        </div>
      )}

      <details className="group mt-2" open={periodType !== 'mes'}>
        <summary className="cursor-pointer list-none text-center text-xs font-semibold text-ink-500 underline decoration-ink-200 underline-offset-4 hover:text-ink-900 dark:text-ink-100">
          {periodType === 'mes' ? 'Ver outro período' : 'Trocar o período'}
        </summary>
        <div className="segmented mt-2" role="group" aria-label="Tipo de período">
          {PERIOD_TYPES.map((opt) => (
            <button
              key={opt.key}
              type="button"
              aria-pressed={periodType === opt.key}
              onClick={() => onChangePeriodType(opt.key)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </details>
    </div>
  );
}

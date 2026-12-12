import { ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { formatMonthLabel, shiftMonthKey } from '../../utils/monthKey.js';

/**
 * Prev/next month switcher — virar a página do livro-caixa.
 * O mês é apresentado como capítulo ("Capítulo 12 · Dezembro 2026"),
 * com a fita marcadora no topo do cartão-folha.
 */
export default function MonthNav({ monthKey, onChange }) {
  const chapter = Number(monthKey.slice(5, 7));
  return (
    <div className="ledger-card relative flex items-center justify-between overflow-hidden bg-white px-2 py-2 mb-4 dark:bg-ink-700">
      <span className="bookmark-ribbon" aria-hidden="true" />
      <button
        type="button"
        onClick={() => onChange(shiftMonthKey(monthKey, -1))}
        aria-label="Mês anterior"
        className="w-9 h-9 flex items-center justify-center rounded-pill text-ledger-600 hover:bg-ledger-50 dark:text-ledger-400 dark:hover:bg-ink-900 active:scale-95 transition"
      >
        <ChevronLeft size={20} strokeWidth={1.75} />
      </button>
      <span className="flex flex-col items-center gap-0.5 text-center">
        <span className="chapter-label flex items-center gap-1.5 text-ledger-600 dark:text-ledger-400">
          <BookOpen size={13} strokeWidth={2} aria-hidden="true" />
          Capítulo {chapter}
        </span>
        <span className="font-chapter text-base font-semibold leading-tight text-ink-900 dark:text-ink-50">
          {formatMonthLabel(monthKey)}
        </span>
      </span>
      <button
        type="button"
        onClick={() => onChange(shiftMonthKey(monthKey, 1))}
        aria-label="Próximo mês"
        className="w-9 h-9 flex items-center justify-center rounded-pill text-ledger-600 hover:bg-ledger-50 dark:text-ledger-400 dark:hover:bg-ink-900 active:scale-95 transition"
      >
        <ChevronRight size={20} strokeWidth={1.75} />
      </button>
    </div>
  );
}

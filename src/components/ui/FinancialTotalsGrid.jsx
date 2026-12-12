import { formatCurrency } from '../../utils/formatCurrency.js';

/**
 * Resumo do capítulo numa folha só, como as linhas finais do livro-caixa:
 * entrou, saiu e o que sobra (ou falta), sem cartões coloridos competindo.
 */
export default function FinancialTotalsGrid({
  incomeLabel,
  incomeValue,
  expenseLabel,
  expenseValue,
  balanceLabel,
  balanceValue,
  incomeHint,
  expenseHint,
  className = '',
}) {
  const falta = balanceValue < 0;
  return (
    <section aria-label="Resumo do período" className={`ledger-card rounded-card bg-white px-4 py-2 shadow-card dark:bg-ink-700 sm:px-5 ${className}`}>
      <div className="summary-line border-b border-dashed border-ink-100 dark:border-ink-900">
        <span className="text-sm text-ink-500 dark:text-ink-100">
          {incomeLabel}
          {incomeHint && <span className="block text-xs text-ink-300">{incomeHint}</span>}
        </span>
        <span className="money text-base font-semibold text-ledger-600 dark:text-ledger-400">{formatCurrency(incomeValue)}</span>
      </div>
      <div className="summary-line border-b border-dashed border-ink-100 dark:border-ink-900">
        <span className="text-sm text-ink-500 dark:text-ink-100">
          {expenseLabel}
          {expenseHint && <span className="block text-xs text-ink-300">{expenseHint}</span>}
        </span>
        <span className="money text-base font-semibold text-ink-900 dark:text-ink-50">{formatCurrency(expenseValue)}</span>
      </div>
      <div className="summary-line">
        <span className="font-chapter text-base font-semibold text-ink-900 dark:text-ink-50">{balanceLabel}</span>
        <span className={`money balance-double-underline px-1 text-lg font-bold ${falta ? 'text-signal-500 dark:text-signal-400' : 'text-ledger-600 dark:text-ledger-400'}`}>
          {formatCurrency(balanceValue)}
        </span>
      </div>
    </section>
  );
}

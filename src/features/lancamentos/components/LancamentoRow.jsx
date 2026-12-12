import { ArrowDownRight, ArrowUpRight, Repeat, Layers } from 'lucide-react';
import { formatCurrency } from '../../../utils/formatCurrency.js';
import { formatDateBR } from '../../../utils/formatDate.js';
import { getColor } from '../../categorias/colorMap.js';
import { getIcon } from '../../categorias/iconMap.js';
import StatusBadge from './StatusBadge.jsx';

export default function LancamentoRow({ lancamento, categoria, onStatusChange, onClick, selecting, selected, onToggle }) {
  const isReceita = lancamento.tipo === 'receita';
  const Icon = isReceita ? ArrowUpRight : ArrowDownRight;
  const CategoriaIcon = categoria ? getIcon(categoria.icone) : null;

  return (
    <div
      onClick={() => selecting ? onToggle(lancamento.id) : onClick(lancamento)}
      className="ledger-row relative flex items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-4 md:px-5 md:py-4 bg-white dark:bg-ink-700 rounded-card
                 cursor-pointer hover:z-20 focus-within:z-20 hover:shadow-card-hover hover:-translate-y-px transition-all"
    >
      <div className="flex items-center gap-2.5 sm:gap-3 md:gap-4 min-w-0 flex-1">
        {selecting && (
          <input
            type="checkbox"
            checked={selected}
            onChange={() => onToggle(lancamento.id)}
            onClick={(event) => event.stopPropagation()}
            aria-label={`Selecionar ${lancamento.descricao}`}
            className="h-4 w-4 rounded border-ink-100 dark:border-ink-700 text-ledger-500"
          />
        )}
        <span
          className={`category-tab w-8 h-8 sm:w-9 sm:h-9 md:w-11 md:h-11 flex items-center justify-center shrink-0 ${
            categoria ? getColor(categoria.corKey).marker : isReceita ? 'bg-ledger-50 text-ledger-600 dark:bg-ink-900 dark:text-ledger-400' : 'bg-paper-dim text-ink-500 dark:bg-ink-900 dark:text-ink-100'
          }`}
        >
          {categoria ? (
            <CategoriaIcon size={16} strokeWidth={2} className="md:w-5 md:h-5" />
          ) : (
            <Icon size={17} strokeWidth={2} className="md:w-5 md:h-5" />
          )}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm md:text-base font-medium text-ink-900 dark:text-ink-50 flex items-center gap-1.5 min-w-0">
            <span className="line-clamp-2 break-words">{lancamento.descricao}</span>
            {lancamento.origemRecorrenciaId && (
              <span title="Recorrente" className="text-clay-600 shrink-0">
                <Repeat size={12} strokeWidth={2.5} />
              </span>
            )}
          </p>
          <p className="line-clamp-2 break-words text-xs md:text-sm text-ink-500 dark:text-ink-100">
            {formatDateBR(lancamento.dataVencimento)}
            {categoria && ` · ${categoria.nome}`}
          </p>
          {lancamento.parcelamentoId && (
            <p className="flex items-center gap-1 text-xs md:text-sm text-ink-500 dark:text-ink-100 mt-0.5">
              <Layers size={11} strokeWidth={2.5} />
              Parcela {lancamento.parcelaAtual}/{lancamento.totalParcelas}
            </p>
          )}
        </div>
      </div>

      <span className="ledger-leader mx-1 hidden min-w-6 flex-1 sm:block" aria-hidden="true" />
      <div className="flex flex-col items-end gap-1.5 shrink-0">
        <span className={`money text-sm md:text-base font-semibold whitespace-nowrap ${isReceita ? 'text-ledger-600' : 'text-ink-900 dark:text-ink-50'}`}>
          {isReceita ? '+' : '-'} {formatCurrency(lancamento.valor)}
        </span>
        {!selecting && <div onClick={(e) => e.stopPropagation()}>
          <StatusBadge
            status={lancamento.status}
            tipo={lancamento.tipo}
            dueDate={lancamento.dataVencimento}
            onChange={(status) => onStatusChange(lancamento.id, status)}
          />
        </div>}
      </div>
    </div>
  );
}

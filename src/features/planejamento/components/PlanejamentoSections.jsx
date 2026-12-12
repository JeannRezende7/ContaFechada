import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, LockKeyhole, Plus, Trash2 } from 'lucide-react';
import { formatCurrency } from '../../../utils/formatCurrency.js';
import { getColor } from '../../categorias/colorMap.js';
import { getIcon } from '../../categorias/iconMap.js';

/**
 * Planejar simples: categoria + quanto quer gastar nela, pronto.
 * No topo, três números um por linha: entra, planejado e livre.
 * Fechar o mês fica recolhido no fim, sem confundir.
 */

function MoneyLine({ label, value, tone = 'ink', strong = false, last = false }) {
  const toneClass = {
    ink: 'text-ink-900 dark:text-ink-50',
    green: 'text-ledger-600 dark:text-ledger-400',
    red: 'text-signal-500 dark:text-signal-400',
  }[tone];
  return (
    <div className={`flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 py-2.5 ${last ? '' : 'border-b border-dashed border-ink-100 dark:border-ink-900'}`}>
      <span className={strong ? 'font-chapter text-base font-semibold text-ink-900 dark:text-ink-50' : 'text-sm text-ink-500 dark:text-ink-100'}>
        {label}
      </span>
      <span className={`money whitespace-nowrap ${strong ? 'balance-double-underline px-1 text-lg font-bold' : 'text-base font-semibold'} ${toneClass}`}>
        {formatCurrency(value)}
      </span>
    </div>
  );
}

export function PlanSummary({ entra, planejado, livre, saldoInput, onSaldoInputChange, onSaveSaldo, saving }) {
  return (
    <section aria-label="Resumo do plano">
      <div className="ledger-card rounded-card bg-white px-4 py-2 shadow-card dark:bg-ink-700 sm:px-5">
        <MoneyLine label="Entra no mês" value={entra} tone="green" />
        <MoneyLine label="Planejado" value={planejado} />
        <MoneyLine label={livre < 0 ? 'Passou do que entra' : 'Livre'} value={livre} tone={livre < 0 ? 'red' : 'green'} strong last />
      </div>
      {livre < 0 && (
        <p className="mt-2 flex items-start gap-2 text-sm font-medium text-signal-500 dark:text-signal-400">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" />
          <span>Você planejou {formatCurrency(Math.abs(livre))} a mais do que entra. Diminua algum valor abaixo.</span>
        </p>
      )}
      <details className="mt-2">
        <summary className="cursor-pointer list-none text-sm font-semibold text-ink-500 underline decoration-ink-200 underline-offset-4 hover:text-ink-900 dark:text-ink-100">
          Ajustar o que você já tinha no começo do mês
        </summary>
        <div className="ledger-card mt-2 rounded-card bg-white p-4 shadow-card dark:bg-ink-700">
          <label className="field-label" htmlFor="saldo-inicial">Quanto você tinha no primeiro dia do mês? (R$)</label>
          <input
            id="saldo-inicial"
            type="number"
            step="0.01"
            inputMode="decimal"
            value={saldoInput}
            onChange={(event) => onSaldoInputChange(event.target.value)}
            className="field money w-full"
          />
          <button type="button" onClick={onSaveSaldo} disabled={saving} className="btn-primary mt-3 w-full sm:w-auto">
            {saving ? 'Salvando…' : 'Salvar'}
          </button>
          <p className="mt-2 text-xs text-ink-500 dark:text-ink-100">Esse valor entra na conta do “Entra no mês”.</p>
        </div>
      </details>
    </section>
  );
}

export function PlanSection({ items, onSave, savingCategory }) {
  const planejadas = items.filter((item) => item.limite > 0);
  const foraDoPlano = items.filter((item) => item.limite <= 0);
  const [novaCategoria, setNovaCategoria] = useState('');
  const [novoValor, setNovoValor] = useState('');

  useEffect(() => {
    if (novaCategoria && !foraDoPlano.some((item) => item.categoria.id === novaCategoria)) {
      setNovaCategoria('');
      setNovoValor('');
    }
  }, [foraDoPlano, novaCategoria]);

  if (items.length === 0) {
    return (
      <section aria-label="Plano por categoria" className="mt-6">
        <div className="ledger-card rounded-card bg-white p-6 text-center shadow-card dark:bg-ink-700">
          <p className="text-sm font-semibold text-ink-900 dark:text-ink-50">Nenhuma categoria de despesa ainda</p>
          <p className="mt-1 text-sm text-ink-500 dark:text-ink-100">Crie uma categoria para poder planejar quanto gastar nela.</p>
          <Link to="/categorias" className="btn-primary mt-4">Criar categoria</Link>
        </div>
      </section>
    );
  }

  const podeAdicionar = novaCategoria && Number(novoValor) > 0 && !savingCategory;

  return (
    <section aria-label="Plano por categoria" className="mt-6">
      <h2 className="font-chapter text-xl font-semibold text-ink-900 dark:text-ink-50">Quanto quer gastar em cada categoria?</h2>
      <p className="mt-0.5 text-sm text-ink-500 dark:text-ink-100">Escolha a categoria, coloque o valor, pronto.</p>

      {foraDoPlano.length > 0 && (
        <div className="ledger-card mt-3 rounded-card bg-white p-4 shadow-card dark:bg-ink-700">
          <p className="field-label">Adicionar categoria ao plano</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Categorias fora do plano">
            {foraDoPlano.map((item) => {
              const Icon = getIcon(item.categoria.icone);
              const color = getColor(item.categoria.corKey);
              const selecionada = novaCategoria === item.categoria.id;
              return (
                <button
                  key={item.categoria.id}
                  type="button"
                  aria-pressed={selecionada}
                  onClick={() => setNovaCategoria(selecionada ? '' : item.categoria.id)}
                  className={`inline-flex min-h-11 max-w-full items-center gap-2 rounded-pill border px-3 py-2 text-sm font-semibold transition-colors ${
                    selecionada
                      ? 'border-ink bg-ink text-paper dark:border-paper dark:bg-paper dark:text-ink-900'
                      : 'border-ink-100 bg-white text-ink-900 hover:border-ink-200 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-50'
                  }`}
                >
                  <span className={`category-tab flex h-6 w-6 shrink-0 items-center justify-center ${color.marker}`}>
                    <Icon size={13} strokeWidth={2} />
                  </span>
                  <span className="truncate">{item.categoria.nome}</span>
                  {item.gasto > 0 && <span className="money shrink-0 text-xs font-medium opacity-75">já gastou {formatCurrency(item.gasto)}</span>}
                </button>
              );
            })}
          </div>
          {novaCategoria && (
            <div className="mt-4">
              <label className="field-label" htmlFor="novo-valor-planejado">Quanto quer gastar nela neste mês? (R$)</label>
              <input
                id="novo-valor-planejado"
                type="number"
                min="0"
                step="0.01"
                inputMode="decimal"
                autoFocus
                placeholder="Ex.: 500"
                value={novoValor}
                onChange={(event) => setNovoValor(event.target.value)}
                className="field money w-full"
              />
              <button
                type="button"
                disabled={!podeAdicionar}
                onClick={() => onSave(novaCategoria, novoValor)}
                className="btn-primary mt-3 w-full disabled:opacity-40 sm:w-auto"
              >
                <Plus size={16} /> Adicionar ao plano
              </button>
            </div>
          )}
        </div>
      )}

      <div className="mt-3 flex flex-col gap-3">
        {planejadas.map((item) => (
          <PlanRow
            key={item.categoria.id}
            item={item}
            saving={savingCategory === item.categoria.id}
            onSave={(value) => onSave(item.categoria.id, value)}
          />
        ))}
        {planejadas.length === 0 && (
          <p className="ledger-card rounded-card bg-white p-4 text-sm text-ink-500 shadow-card dark:bg-ink-700 dark:text-ink-100">
            Nada planejado ainda. Toque numa categoria acima e coloque quanto quer gastar nela.
          </p>
        )}
      </div>
    </section>
  );
}

function PlanRow({ item, saving, onSave }) {
  const [value, setValue] = useState(String(item.limite));
  useEffect(() => { setValue(String(item.limite)); }, [item.limite]);

  const Icon = getIcon(item.categoria.icone);
  const color = getColor(item.categoria.corKey);
  const width = Math.min(100, Math.round(item.percentual));
  const mudou = value !== String(item.limite);

  let situacao;
  if (item.status === 'excedido') {
    situacao = <p className="mt-1.5 text-sm font-semibold text-signal-500 dark:text-signal-400">Passou do planejado em {formatCurrency(Math.abs(item.restante))}.</p>;
  } else if (item.status === 'atencao') {
    situacao = <p className="mt-1.5 text-sm font-semibold text-pending-600 dark:text-pending-400">Quase lá: restam {formatCurrency(item.restante)}.</p>;
  } else {
    situacao = <p className="mt-1.5 text-sm text-ink-500 dark:text-ink-100">Ainda pode gastar {formatCurrency(item.restante)} aqui.</p>;
  }

  return (
    <div className="ledger-card rounded-card bg-white p-4 shadow-card dark:bg-ink-700">
      <div className="flex min-w-0 items-center gap-3">
        <span className={`category-tab flex h-10 w-10 shrink-0 items-center justify-center ${color.marker}`}>
          <Icon size={17} strokeWidth={2} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="break-words text-sm font-semibold text-ink-900 dark:text-ink-50">{item.categoria.nome}</p>
          <p className="break-words text-xs text-ink-500 dark:text-ink-100">
            Gastou <span className="money font-semibold">{formatCurrency(item.gasto)}</span> de <span className="money font-semibold">{formatCurrency(item.limite)}</span>
          </p>
        </div>
      </div>

      <div
        className="mt-3 h-2 overflow-hidden rounded-pill bg-paper-dim dark:bg-ink-900"
        role="progressbar"
        aria-label={`Uso do planejado de ${item.categoria.nome}`}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={Math.round(item.percentual)}
      >
        <div
          className={`h-full rounded-pill transition-[width] ${item.status === 'excedido' ? 'bg-signal-500' : item.status === 'atencao' ? 'bg-pending-400' : 'bg-ledger-600'}`}
          style={{ width: `${width}%` }}
        />
      </div>
      {situacao}

      <label className="field-label mt-3" htmlFor={`planejado-${item.categoria.id}`}>Planejado para o mês (R$)</label>
      <input
        id={`planejado-${item.categoria.id}`}
        type="number"
        min="0"
        step="0.01"
        inputMode="decimal"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className="field money w-full"
      />
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={() => onSave(value)}
          disabled={saving || !mudou}
          className="btn-primary flex-1 disabled:opacity-40"
        >
          {saving ? 'Salvando…' : 'Salvar valor'}
        </button>
        <button
          type="button"
          onClick={() => onSave('')}
          disabled={saving}
          className="btn-quiet flex-1 text-signal-500 dark:text-signal-400"
        >
          <Trash2 size={15} /> Tirar do plano
        </button>
      </div>
    </div>
  );
}

export function ClosingSection({
  summary,
  saved,
  saldoReal,
  onSaldoRealChange,
  notes,
  onNotesChange,
  carryPending,
  onCarryPendingChange,
  onCloseMonth,
  saving,
}) {
  if (saved) {
    return (
      <section aria-label="Fechar o mês">
        <div className="ledger-card relative overflow-hidden rounded-card bg-ledger-50 p-5 dark:bg-ink-700">
          <span className="stamp stamp-static absolute right-4 top-4 bg-ledger-500/10 px-2.5 py-1 text-xs text-ledger-700 dark:text-ledger-400">Mês fechado</span>
          <div className="flex items-center gap-2 text-ledger-700 dark:text-ledger-400">
            <LockKeyhole size={18} />
            <p className="font-chapter text-lg font-semibold">Capítulo fechado</p>
          </div>
          <p className="mt-1 max-w-[75%] text-sm text-ink-500 dark:text-ink-100">
            Este resumo ficou guardado do jeito que estava no fechamento. Editar contas depois não muda estes números.
          </p>
        </div>
        <div className="ledger-card mt-3 rounded-card bg-white px-4 py-2 shadow-card dark:bg-ink-700 sm:px-5">
          <MoneyLine label="O livro calculou" value={saved.saldoCalculado} />
          <MoneyLine label="Você tinha na conta" value={saved.saldoReal} />
          <MoneyLine label="Diferença" value={saved.diferenca} tone={saved.diferenca === 0 ? 'green' : 'red'} strong last />
        </div>
        <p className="mt-2 text-sm text-ink-500 dark:text-ink-100">
          {saved.pendenciasNoFechamento === 0
            ? 'Nenhuma conta ficou pendente neste capítulo.'
            : `${saved.pendenciasNoFechamento} conta(s) estavam pendentes quando o capítulo fechou.`}
        </p>
        {saved.observacoes && (
          <p className="ledger-card mt-3 rounded-card bg-white p-4 text-sm text-ink-500 shadow-card dark:bg-ink-700 dark:text-ink-100">{saved.observacoes}</p>
        )}
      </section>
    );
  }

  const actual = Number(saldoReal) || 0;
  const diferenca = actual - summary.saldoCalculado;
  const temSaldo = saldoReal !== '';

  return (
    <section aria-label="Fechar o mês">
      <p className="mb-3 text-sm text-ink-500 dark:text-ink-100">Quando o mês acabar, feche o capítulo: o app guarda um resumo e confere se o livro bate com a sua conta de verdade.</p>
      <div className="ledger-card rounded-card bg-white px-4 py-2 shadow-card dark:bg-ink-700 sm:px-5">
        <MoneyLine label="Entrou de verdade (já recebido)" value={summary.receitas} tone="green" />
        <MoneyLine label="Saiu de verdade (já pago)" value={summary.despesas} />
        <MoneyLine label="O livro calcula que sobrou" value={summary.saldoCalculado} strong last />
      </div>

      <div className="ledger-card mt-3 rounded-card bg-white p-4 shadow-card dark:bg-ink-700">
        {summary.pendentes.length > 0 ? (
          <p className="flex items-start gap-2 text-sm text-pending-600 dark:text-pending-400">
            <AlertTriangle size={16} className="mt-0.5 shrink-0" />
            <span>
              Ainda há <strong>{summary.pendentes.length} conta(s) sem pagar ou receber</strong> neste mês.
              Você pode fechar assim mesmo e levar essas contas para o mês seguinte.
            </span>
          </p>
        ) : (
          <p className="flex items-start gap-2 text-sm text-ledger-700 dark:text-ledger-400">
            <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
            <span>Todas as contas deste mês estão pagas ou recebidas. Pode fechar tranquilo.</span>
          </p>
        )}

        <label className="field-label mt-4" htmlFor="saldo-real">Quanto você tem na conta agora? (R$)</label>
        <input
          id="saldo-real"
          type="number"
          step="0.01"
          inputMode="decimal"
          value={saldoReal}
          onChange={(e) => onSaldoRealChange(e.target.value)}
          placeholder="Ex.: 850,00"
          className="field money"
        />
        {temSaldo && (
          <p className={`mt-2 text-sm font-medium ${diferenca === 0 ? 'text-ledger-700 dark:text-ledger-400' : 'text-signal-500 dark:text-signal-400'}`}>
            {diferenca === 0
              ? 'Bateu certinho com o livro.'
              : diferenca > 0
                ? `Você tem ${formatCurrency(diferenca)} a mais do que o livro calculou. Talvez faltou anotar uma entrada.`
                : `Você tem ${formatCurrency(Math.abs(diferenca))} a menos do que o livro calculou. Talvez faltou anotar um gasto.`}
          </p>
        )}

        {summary.pendentes.length > 0 && (
          <label className="mt-4 flex min-h-11 cursor-pointer items-start gap-2.5 text-sm text-ink-900 dark:text-ink-50">
            <input
              type="checkbox"
              checked={carryPending}
              onChange={(e) => onCarryPendingChange(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 accent-[#256D46]"
            />
            <span>
              Levar as contas pendentes para o mês seguinte
              <span className="block text-xs text-ink-500 dark:text-ink-100">Elas mudam de capítulo, mantendo o mesmo dia de vencimento.</span>
            </span>
          </label>
        )}

        <details className="mt-3">
          <summary className="cursor-pointer list-none text-sm font-semibold text-ink-500 underline decoration-ink-200 underline-offset-4 hover:text-ink-900 dark:text-ink-100">
            Escrever uma observação (opcional)
          </summary>
          <textarea
            value={notes}
            onChange={(e) => onNotesChange(e.target.value)}
            rows="3"
            placeholder="Ex.: mês do IPVA, apertou mas fechou."
            className="field mt-2 resize-none"
          />
        </details>

        <button
          type="button"
          disabled={saving || !temSaldo}
          onClick={onCloseMonth}
          className="btn-primary mt-4 w-full py-3 text-base"
        >
          {saving ? 'Fechando…' : 'Fechar este capítulo'}
        </button>
        <p className="mt-2 text-center text-xs text-ink-500 dark:text-ink-100">
          Fechar não apaga nada: só guarda o resumo deste mês.
        </p>
      </div>
    </section>
  );
}

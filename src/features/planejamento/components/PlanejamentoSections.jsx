import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, LockKeyhole } from 'lucide-react';
import { formatCurrency } from '../../../utils/formatCurrency.js';
import { formatDateBR } from '../../../utils/formatDate.js';
import { getColor } from '../../categorias/colorMap.js';
import { getIcon } from '../../categorias/iconMap.js';

/**
 * Planejar em linguagem comum, numa página só:
 * 1) como o mês está, 2) limites por categoria, 3) fechar o capítulo.
 * Detalhes (saldo de partida, dia a dia, observações) ficam recolhidos.
 */

function SectionTitle({ step, title, hint }) {
  return (
    <div className="mb-3 mt-8 first:mt-0">
      <p className="chapter-label text-ledger-600 dark:text-ledger-400">Passo {step}</p>
      <h2 className="mt-0.5 font-chapter text-xl font-semibold text-ink-900 dark:text-ink-50">{title}</h2>
      {hint && <p className="mt-0.5 text-sm text-ink-500 dark:text-ink-100">{hint}</p>}
    </div>
  );
}

function MoneyLine({ label, value, tone = 'ink', strong = false, last = false }) {
  const toneClass = {
    ink: 'text-ink-900 dark:text-ink-50',
    green: 'text-ledger-600 dark:text-ledger-400',
    red: 'text-signal-500 dark:text-signal-400',
  }[tone];
  return (
    <div className={`summary-line ${last ? '' : 'border-b border-dashed border-ink-100 dark:border-ink-900'}`}>
      <span className={strong ? 'font-chapter text-base font-semibold text-ink-900 dark:text-ink-50' : 'text-sm text-ink-500 dark:text-ink-100'}>
        {label}
      </span>
      <span className={`money ${strong ? 'balance-double-underline px-1 text-lg font-bold' : 'text-base font-semibold'} ${toneClass}`}>
        {formatCurrency(value)}
      </span>
    </div>
  );
}

export function ForecastSection({ forecast, saldoInput, onSaldoInputChange, onSaveSaldo, saving }) {
  const falta = forecast.saldoFinalPrevisto < 0;
  return (
    <section aria-label="Como está o mês">
      <SectionTitle step={1} title="Como está o mês" hint="Contando tudo que já foi anotado neste capítulo." />
      <div className="ledger-card rounded-card bg-white px-4 py-2 shadow-card dark:bg-ink-700 sm:px-5">
        <MoneyLine label="Você começou o mês com" value={forecast.saldoInicial} />
        <MoneyLine label="Entrou e ainda vai entrar" value={forecast.receitasPrevistas} tone="green" />
        <MoneyLine label="Saiu e ainda vai sair" value={forecast.despesasPrevistas} />
        <MoneyLine
          label={falta ? 'Vai faltar no fim do mês' : 'Vai sobrar no fim do mês'}
          value={forecast.saldoFinalPrevisto}
          tone={falta ? 'red' : 'green'}
          strong
          last
        />
      </div>

      {forecast.dataSaldoNegativo ? (
        <div className="mt-3 flex items-start gap-3 rounded-card border border-signal-200 bg-signal-50 p-4 text-signal-600 dark:border-ink-700 dark:bg-ink-700 dark:text-signal-400">
          <AlertTriangle size={18} className="mt-0.5 shrink-0" />
          <p className="text-sm">
            <strong>Atenção:</strong> do jeito que está, o dinheiro acaba em{' '}
            <strong>{formatDateBR(forecast.dataSaldoNegativo)}</strong>. Vale rever uma conta ou adiar um gasto.
          </p>
        </div>
      ) : (
        <div className="mt-3 flex items-start gap-3 rounded-card border border-ledger-200 bg-ledger-50 p-4 text-ledger-700 dark:border-ink-700 dark:bg-ink-700 dark:text-ledger-400">
          <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
          <p className="text-sm">O dinheiro dura o mês inteiro, se nada novo entrar na lista.</p>
        </div>
      )}

      <details className="mt-3 rounded-card border border-ink-100 bg-white px-4 py-3 dark:border-ink-700 dark:bg-ink-700">
        <summary className="cursor-pointer list-none text-sm font-semibold text-ink-500 underline decoration-ink-200 underline-offset-4 hover:text-ink-900 dark:text-ink-100">
          Ver detalhes e ajustar o começo do mês
        </summary>
        <div className="mt-4">
          <label className="field-label" htmlFor="saldo-inicial">Quanto você tinha no primeiro dia do mês?</label>
          <div className="flex gap-2">
            <input
              id="saldo-inicial"
              type="number"
              step="0.01"
              value={saldoInput}
              onChange={(event) => onSaldoInputChange(event.target.value)}
              className="field money min-w-0 flex-1"
            />
            <button type="button" onClick={onSaveSaldo} disabled={saving} className="btn-primary shrink-0">
              {saving ? 'Salvando…' : 'Salvar'}
            </button>
          </div>
          <p className="mt-2 text-xs text-ink-500 dark:text-ink-100">
            É o dinheiro que já estava na conta quando o mês começou. Ele entra na conta da sobra.
          </p>

          {forecast.timeline.length > 0 && (
            <div className="mt-5">
              <h3 className="text-sm font-semibold text-ink-900 dark:text-ink-50">Dia a dia</h3>
              <div className="mt-1 divide-y divide-dashed divide-ink-100 dark:divide-ink-900">
                {forecast.timeline.map((event) => (
                  <div key={event.date} className="flex items-baseline justify-between gap-3 py-2 text-sm">
                    <span className="text-ink-500 dark:text-ink-100">
                      {formatDateBR(event.date)}
                      <span className={`money ml-2 font-medium ${event.movement >= 0 ? 'text-ledger-600 dark:text-ledger-400' : 'text-signal-500 dark:text-signal-400'}`}>
                        {event.movement >= 0 ? '+' : '−'} {formatCurrency(Math.abs(event.movement))}
                      </span>
                    </span>
                    <span className={`money font-semibold ${event.balance < 0 ? 'text-signal-500 dark:text-signal-400' : 'text-ink-900 dark:text-ink-50'}`}>
                      {formatCurrency(event.balance)}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-1 text-xs text-ink-500 dark:text-ink-100">A coluna da direita é quanto sobra depois de cada dia.</p>
            </div>
          )}
        </div>
      </details>
    </section>
  );
}

export function BudgetsSection({ items, onSave, savingCategory }) {
  if (items.length === 0) {
    return (
      <section aria-label="Limites por categoria">
        <SectionTitle step={2} title="Limites por categoria" />
        <div className="ledger-card rounded-card bg-white p-6 text-center shadow-card dark:bg-ink-700">
          <p className="text-sm font-semibold text-ink-900 dark:text-ink-50">Nenhuma categoria de despesa ainda</p>
          <p className="mt-1 text-sm text-ink-500 dark:text-ink-100">Crie uma categoria para poder colocar um limite nela.</p>
          <Link to="/categorias" className="btn-primary mt-4">Criar categoria</Link>
        </div>
      </section>
    );
  }

  const comLimiteOuGasto = items.filter((item) => item.limite > 0 || item.gasto > 0);
  const restantes = items.filter((item) => item.limite <= 0 && item.gasto <= 0);

  return (
    <section aria-label="Limites por categoria">
      <SectionTitle
        step={2}
        title="Limites por categoria"
        hint="Quanto você quer gastar no máximo em cada parte da vida, neste mês."
      />
      <div className="flex flex-col gap-3">
        {comLimiteOuGasto.map((item) => (
          <BudgetRow
            key={item.categoria.id}
            item={item}
            saving={savingCategory === item.categoria.id}
            onSave={(value) => onSave(item.categoria.id, value)}
          />
        ))}
        {comLimiteOuGasto.length === 0 && (
          <p className="ledger-card rounded-card bg-white p-4 text-sm text-ink-500 shadow-card dark:bg-ink-700 dark:text-ink-100">
            Nenhum gasto anotado ainda neste mês. Quando anotar, as categorias aparecem aqui para você colocar um limite.
          </p>
        )}
      </div>

      {restantes.length > 0 && (
        <details className="mt-3 rounded-card border border-ink-100 bg-white px-4 py-3 dark:border-ink-700 dark:bg-ink-700">
          <summary className="cursor-pointer list-none text-sm font-semibold text-ink-500 underline decoration-ink-200 underline-offset-4 hover:text-ink-900 dark:text-ink-100">
            Colocar limite em outra categoria ({restantes.length})
          </summary>
          <div className="mt-3 flex flex-col gap-3">
            {restantes.map((item) => (
              <BudgetRow
                key={item.categoria.id}
                item={item}
                saving={savingCategory === item.categoria.id}
                onSave={(value) => onSave(item.categoria.id, value)}
              />
            ))}
          </div>
        </details>
      )}
    </section>
  );
}

function BudgetRow({ item, saving, onSave }) {
  const [value, setValue] = useState(item.limite ? String(item.limite) : '');
  useEffect(() => {
    setValue(item.limite ? String(item.limite) : '');
  }, [item.limite]);

  const Icon = getIcon(item.categoria.icone);
  const color = getColor(item.categoria.corKey);
  const width = Math.min(100, Math.round(item.percentual));
  const mudou = value !== (item.limite ? String(item.limite) : '');

  let situacao = null;
  if (item.limite > 0) {
    if (item.status === 'excedido') {
      situacao = <p className="mt-1.5 text-sm font-semibold text-signal-500 dark:text-signal-400">Passou do limite em {formatCurrency(Math.abs(item.restante))}.</p>;
    } else if (item.status === 'atencao') {
      situacao = <p className="mt-1.5 text-sm font-semibold text-pending-600 dark:text-pending-400">Quase no limite: restam {formatCurrency(item.restante)}.</p>;
    } else {
      situacao = <p className="mt-1.5 text-sm text-ink-500 dark:text-ink-100">Ainda pode gastar {formatCurrency(item.restante)} aqui.</p>;
    }
  }

  return (
    <div className="ledger-card rounded-card bg-white p-4 shadow-card dark:bg-ink-700">
      <div className="flex items-center gap-3">
        <span className={`category-tab flex h-10 w-10 shrink-0 items-center justify-center ${color.marker}`}>
          <Icon size={17} strokeWidth={2} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-ink-900 dark:text-ink-50">{item.categoria.nome}</p>
          <p className="text-xs text-ink-500 dark:text-ink-100">
            {item.limite > 0
              ? <>Gastou <span className="money font-semibold">{formatCurrency(item.gasto)}</span> de <span className="money font-semibold">{formatCurrency(item.limite)}</span></>
              : <>Gastou <span className="money font-semibold">{formatCurrency(item.gasto)}</span> · sem limite</>}
          </p>
        </div>
      </div>

      {item.limite > 0 && (
        <div
          className="mt-3 h-2 overflow-hidden rounded-pill bg-paper-dim dark:bg-ink-900"
          role="progressbar"
          aria-label={`Uso do limite de ${item.categoria.nome}`}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow={Math.round(item.percentual)}
        >
          <div
            className={`h-full rounded-pill transition-[width] ${item.status === 'excedido' ? 'bg-signal-500' : item.status === 'atencao' ? 'bg-pending-400' : 'bg-ledger-600'}`}
            style={{ width: `${width}%` }}
          />
        </div>
      )}
      {situacao}

      <div className="mt-3 flex items-end gap-2">
        <label className="min-w-0 flex-1">
          <span className="field-label">Limite do mês (R$)</span>
          <input
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            placeholder="Sem limite"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            className="field money"
          />
        </label>
        <button
          type="button"
          onClick={() => onSave(value)}
          disabled={saving || !mudou}
          className="btn-quiet shrink-0 disabled:opacity-40"
        >
          {saving ? 'Salvando…' : 'Salvar'}
        </button>
      </div>
      <p className="mt-1.5 text-xs text-ink-500 dark:text-ink-100">Deixe vazio e salve para tirar o limite.</p>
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
        <SectionTitle step={3} title="Fechar o mês" />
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
      <SectionTitle
        step={3}
        title="Fechar o mês"
        hint="Quando o mês acabar, feche o capítulo: o app guarda um resumo e confere se o livro bate com a sua conta de verdade."
      />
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

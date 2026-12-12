import { useEffect, useMemo, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Receipt } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext.jsx';
import { repositories } from '../../../repositories/index.js';
import { useConfirmChoice } from '../../../contexts/ConfirmContext.jsx';
import { getTodayISODate, isSaneISODate } from '../../../utils/formatDate.js';
import { getCurrentMonthKey } from '../../../utils/monthKey.js';
import { PERIOD_TYPES, getRangeForPeriod, monthKeysInRange } from '../../../utils/periodRange.js';
import { buildLancamentoMatcher } from '../utils/searchLancamentos.js';
import LancamentoModal from '../components/LancamentoModal.jsx';
import RecorrenciaModal from '../components/RecorrenciaModal.jsx';
import {
  ActiveRecurrences,
  LancamentosActions,
  LancamentosList,
  LancamentosFilters,
  LancamentosSearch,
  LancamentoTabs,
} from '../components/LancamentosSections.jsx';
import PeriodNav from '../../../components/ui/PeriodNav.jsx';
import FinancialTotalsGrid from '../../../components/ui/FinancialTotalsGrid.jsx';
import FeedbackMessage from '../../../components/ui/FeedbackMessage.jsx';
import LoadingScreen from '../../../components/ui/LoadingScreen.jsx';
import Topbar from '../../../components/layout/Topbar.jsx';

// A importação de fatura em PDF foi desativada (docs/ROADMAP_MONETIZACAO.txt,
// item 2) — o componente, o parser e o pdf.worker continuam no repositório
// para retomada futura, só não são mais referenciados por nenhuma página, o
// que já basta para o Rollup excluí-los do build de produção.

const PERIOD_SESSION_KEY = 'contafechada:lancamentos-period';
const VALID_PERIOD_TYPES = new Set(PERIOD_TYPES.map((item) => item.key));

function readPeriodSession() {
  const fallback = {
    periodType: 'mes',
    anchor: getTodayISODate(),
    customRange: { de: '', ate: '' },
  };

  try {
    const stored = JSON.parse(sessionStorage.getItem(PERIOD_SESSION_KEY));
    if (!stored || !VALID_PERIOD_TYPES.has(stored.periodType) || !isSaneISODate(stored.anchor) || !stored.anchor) {
      return fallback;
    }
    return {
      periodType: stored.periodType,
      anchor: stored.anchor,
      customRange: {
        de: isSaneISODate(stored.customRange?.de) ? stored.customRange?.de ?? '' : '',
        ate: isSaneISODate(stored.customRange?.ate) ? stored.customRange?.ate ?? '' : '',
      },
    };
  } catch {
    return fallback;
  }
}

export default function LancamentosPage() {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const uid = user?.uid;
  const confirmChoice = useConfirmChoice();
  const initialPeriod = useMemo(readPeriodSession, []);
  const [tab, setTab] = useState('despesa');
  const [periodType, setPeriodType] = useState(initialPeriod.periodType);
  const [anchor, setAnchor] = useState(initialPeriod.anchor);
  const [customRange, setCustomRange] = useState(initialPeriod.customRange);

  useEffect(() => {
    try {
      sessionStorage.setItem(PERIOD_SESSION_KEY, JSON.stringify({ periodType, anchor, customRange }));
    } catch {
      // A tela continua funcional quando o armazenamento do navegador estiver indisponível.
    }
  }, [periodType, anchor, customRange]);

  function tryChangeAnchor(nextAnchor) {
    setAnchor(nextAnchor);
  }

  function tryChangeCustomRange(next) {
    setCustomRange(next);
  }
  const [lancamentos, setLancamentos] = useState([]);
  const [recorrencias, setRecorrencias] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [duplicating, setDuplicating] = useState(false);
  const [recorrenciaModalOpen, setRecorrenciaModalOpen] = useState(false);
  const [editingRecorrencia, setEditingRecorrencia] = useState(null);
  const [busca, setBusca] = useState(() => searchParams.get('q') || '');
  const [quickFilter, setQuickFilter] = useState('todos');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [carregado, setCarregado] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  const { gte, lte } = getRangeForPeriod(periodType, anchor, customRange);

  // Novo lançamento nasce no mês que o usuário está navegando. No mês atual,
  // preserva hoje; em outro mês, começa pelo primeiro dia.
  const defaultMonthKeyForNovo = periodType === 'mes' ? anchor.slice(0, 7) : getCurrentMonthKey();
  const defaultDateForNovo =
    defaultMonthKeyForNovo === getCurrentMonthKey()
      ? getTodayISODate()
      : `${defaultMonthKeyForNovo}-01`;

  const reload = useCallback(async () => {
    if (!uid) return;
    const meses = monthKeysInRange(gte, lte);

    // listLancamentosByRange doesn't depend on recorrencias, so fire it in
    // true parallel instead of waiting on recurrence generation first —
    // that only matters on the rare visit where a recorrência's instance for
    // this month hasn't been generated yet (first visit of the month), in
    // which case we re-fetch once more below.
    const [todasRecorrencias, items] = await Promise.all([
      repositories.recorrencias.list(uid),
      repositories.lancamentos.listByRange(uid, gte, lte),
    ]);
    const gerouAlgo = await repositories.recorrencias.ensureGeneratedForMonths(uid, meses, todasRecorrencias);

    setLancamentos(gerouAlgo ? await repositories.lancamentos.listByRange(uid, gte, lte) : items);
    setRecorrencias(todasRecorrencias);
    setCarregado(true);
  }, [uid, gte, lte]);

  useEffect(() => {
    reload();
  }, [reload]);

  useEffect(() => {
    if (!feedback) return undefined;
    const timer = setTimeout(() => setFeedback(''), 4000);
    return () => clearTimeout(timer);
  }, [feedback]);

  // Categorias don't depend on the selected period — loaded once per user.
  useEffect(() => {
    if (!uid) return;
    repositories.categorias.ensureDefaults(uid).then(setCategorias);
  }, [uid]);

  const categoriasById = useMemo(
    () => Object.fromEntries(categorias.map((c) => [c.id, c])),
    [categorias]
  );

  const lancamentosDoTipo = useMemo(
    () => lancamentos.filter((l) => l.tipo === tab),
    [lancamentos, tab]
  );

  const lancamentosFiltrados = useMemo(() => {
    const matcher = buildLancamentoMatcher(busca, categoriasById);
    return lancamentosDoTipo.filter((item) => {
      if (!matcher(item)) return false;
      if (categoryFilter && item.categoriaId !== categoryFilter) return false;
      if (quickFilter === 'pendente' && item.status !== 'pendente') return false;
      if (quickFilter === 'atrasado' && item.status !== 'atrasado') return false;
      if (quickFilter === 'concluido' && item.status !== (tab === 'receita' ? 'recebido' : 'pago')) return false;
      if (quickFilter === 'sem_categoria' && item.categoriaId) return false;
      return true;
    }).sort((a, b) => b.dataVencimento.localeCompare(a.dataVencimento));
  }, [lancamentosDoTipo, busca, categoriasById, categoryFilter, quickFilter, tab]);

  const categoriasDoTipo = useMemo(
    () => categorias.filter((categoria) => categoria.tipo === tab),
    [categorias, tab]
  );

  useEffect(() => {
    setQuickFilter('todos');
    setCategoryFilter('');
  }, [tab, gte, lte]);

  // Totals reflect the whole period regardless of the despesa/receita tab —
  // the tab only filters which rows are listed below.
  const totais = useMemo(() => {
    let receita = 0;
    let despesa = 0;
    for (const l of lancamentos) {
      const valor = Number(l.valor) || 0;
      if (l.tipo === 'receita') receita += valor;
      else despesa += valor;
    }
    return { receita, despesa, saldo: receita - despesa };
  }, [lancamentos]);

  // Keyboard shortcut for quick entry: press "n".
  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'n' && !modalOpen && document.activeElement.tagName !== 'INPUT') {
        setEditing(null);
        setDuplicating(false);
        setModalOpen(true);
      }
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [modalOpen]);

  async function handleSave(data) {
    setSaving(true);
    setFeedback('');
    const { recorrente, parcelado, simulacao, ...rest } = data;
    try {
      if (recorrente) {
        await repositories.recorrencias.create(uid, rest);
      } else if (simulacao) {
      const total = Math.max(0, Number(rest.valorTotal) || 0);
      const entrada = Math.min(total, Math.max(0, Number(rest.entrada) || 0));
      if (entrada > 0) {
        await repositories.lancamentos.create(uid, {
          tipo: 'despesa',
          descricao: rest.descricao?.trim() ? `${rest.descricao.trim()} (entrada)` : 'Entrada',
          valor: entrada,
          dataVencimento: rest.dataVencimento,
          dataPagamento: rest.dataVencimento,
          status: 'pago',
          observacoes: rest.observacoes || 'Criado pelo simulador de compra.',
          categoriaId: rest.categoriaId,
        });
      }
      if (total - entrada > 0) {
        await repositories.lancamentos.createParcelamento(uid, {
          tipo: 'despesa',
          descricao: rest.descricao,
          valorTotal: total - entrada,
          numParcelas: Math.max(1, Number(rest.numParcelas) || 1),
          dataVencimento: rest.dataVencimento,
          observacoes: rest.observacoes || 'Criado pelo simulador de compra.',
          categoriaId: rest.categoriaId,
        });
      }
      } else if (parcelado) {
        await repositories.lancamentos.createParcelamento(uid, rest);
      } else if (editing && !duplicating) {
        await repositories.lancamentos.update(uid, editing.id, rest);
      } else {
        await repositories.lancamentos.create(uid, rest);
      }
      setModalOpen(false);
      setDuplicating(false);
      await reload();
      setFeedback(editing && !duplicating ? 'Lançamento atualizado.' : 'Lançamento criado.');
    } catch {
      setFeedback('Não foi possível salvar o lançamento. Tente novamente.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteLancamento(item, { futureInstallments = false, futureRecorrencia = false, allRecorrencia = false } = {}) {
    setSaving(true);
    try {
      if (futureInstallments && item.parcelamentoId && item.totalParcelas) {
        const ids = [];
        for (let n = item.parcelaAtual; n <= item.totalParcelas; n++) ids.push(`${item.parcelamentoId}_${n}`);
        await repositories.lancamentos.removeByIds(uid, ids);
      } else if ((futureRecorrencia || allRecorrencia) && item.origemRecorrenciaId) {
        await repositories.lancamentos.removeGeneratedFromRecorrencia(
          uid,
          item.origemRecorrenciaId,
          futureRecorrencia ? { fromMonthKey: item.mesReferencia } : {}
        );
        if (allRecorrencia) await repositories.recorrencias.remove(uid, item.origemRecorrenciaId);
      } else {
        await repositories.lancamentos.remove(uid, item.id);
      }
      setModalOpen(false);
      await reload();
      setFeedback('Lançamento(s) excluído(s).');
    } catch {
      setFeedback('Não foi possível excluir o lançamento. Tente novamente.');
    } finally {
      setSaving(false);
    }
  }

  async function handleStatusChange(id, status) {
    setSaving(true);
    try {
      await repositories.lancamentos.setStatus(uid, id, status);
      await reload();
      setFeedback('Status atualizado.');
    } catch {
      setFeedback('Não foi possível atualizar o status. Tente novamente.');
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveRecorrencia(id, data, { updateGeneratedFromMonth = null } = {}) {
    await repositories.recorrencias.update(uid, id, data);
    if (updateGeneratedFromMonth) {
      await repositories.lancamentos.updateGeneratedFromRecorrencia(uid, id, data, updateGeneratedFromMonth);
    }
    setRecorrenciaModalOpen(false);
    reload();
  }

  async function handleDeleteRecorrencia(id, { deleteGerados = false } = {}) {
    if (deleteGerados) await repositories.lancamentos.removeGeneratedFromRecorrencia(uid, id);
    await repositories.recorrencias.remove(uid, id);
    setRecorrenciaModalOpen(false);
    reload();
  }

  async function handleEncerrarRecorrenciaInline(r) {
    const escolha = await confirmChoice(
      `Encerrar a recorrência "${r.descricao}"?`,
      [
        { value: 'keep', label: 'Encerrar e manter os já gerados', tone: 'primary' },
        { value: 'delete', label: 'Encerrar e excluir os já gerados', tone: 'danger' },
        { value: 'cancel', label: 'Cancelar', tone: 'neutral' },
      ]
    );
    if (escolha === 'keep') handleDeleteRecorrencia(r.id);
    else if (escolha === 'delete') handleDeleteRecorrencia(r.id, { deleteGerados: true });
  }

  const ativos = recorrencias.filter((r) => r.ativo && r.tipo === tab);

  if (!carregado) {
    return (
      <>
        <Topbar title="Contas do mês" icon={Receipt} />
        <LoadingScreen />
      </>
    );
  }

  return (
    <>
      <Topbar title="Contas do mês" icon={Receipt} />
      <div className="mx-auto max-w-4xl p-4 pb-[calc(6rem+env(safe-area-inset-bottom))] md:p-8">
        <PeriodNav
          periodType={periodType}
          anchor={anchor}
          customRange={customRange}
          onChangePeriodType={(next) => {
            setPeriodType(next);
            const today = getTodayISODate();
            setAnchor(today);
            if (next === 'periodo') setCustomRange({ de: today, ate: today });
          }}
          onChangeAnchor={tryChangeAnchor}
          onChangeCustomRange={tryChangeCustomRange}
        />

        <FinancialTotalsGrid
          className="mb-4"
          incomeLabel="Entrou e vai entrar"
          incomeValue={totais.receita}
          expenseLabel="Saiu e vai sair"
          expenseValue={totais.despesa}
          balanceLabel={totais.saldo < 0 ? 'Falta neste capítulo' : 'Sobra neste capítulo'}
          balanceValue={totais.saldo}
        />

        <LancamentoTabs tab={tab} onChange={setTab} />

        <LancamentosSearch
          busca={busca}
          onChange={setBusca}
          filtersOpen={filtersOpen}
          filtersActive={Boolean(categoryFilter || quickFilter !== 'todos')}
          onToggleFilters={() => setFiltersOpen((current) => !current)}
        />
        <LancamentosFilters
          open={filtersOpen}
          quickFilter={quickFilter}
          categoryFilter={categoryFilter}
          categorias={categoriasDoTipo}
          onQuickChange={(filter) => {
            setQuickFilter(filter);
            if (filter === 'sem_categoria') setCategoryFilter('');
          }}
          onCategoryChange={(categoriaId) => {
            setCategoryFilter(categoriaId);
            if (categoriaId && quickFilter === 'sem_categoria') setQuickFilter('todos');
          }}
          onClear={() => {
            setQuickFilter('todos');
            setCategoryFilter('');
          }}
        />
        <FeedbackMessage message={feedback} error={feedback.startsWith('Não foi')} className="mb-3" />
        <LancamentosActions
          filteredCount={lancamentosFiltrados.length}
          onNew={() => {
            setEditing(null);
            setDuplicating(false);
            setModalOpen(true);
          }}
        />
        <LancamentosList
          items={lancamentosFiltrados}
          totalCount={lancamentosDoTipo.length}
          busca={busca}
          categoriasById={categoriasById}
          onStatusChange={handleStatusChange}
          onSelect={(item) => {
            setEditing(item);
            setModalOpen(true);
          }}
          onNew={() => {
            setEditing(null);
            setDuplicating(false);
            setModalOpen(true);
          }}
          filtersActive={Boolean(busca || categoryFilter || quickFilter !== 'todos')}
        />


        <ActiveRecurrences
          items={ativos}
          onSelect={(item) => {
            setEditingRecorrencia(item);
            setRecorrenciaModalOpen(true);
          }}
          onEnd={handleEncerrarRecorrenciaInline}
        />
      </div>

      <LancamentoModal
        open={modalOpen}
        initialData={editing}
        categorias={categorias}
        defaultTipo={tab}
        defaultDate={defaultDateForNovo}
        defaultMonthKey={defaultMonthKeyForNovo}
        onClose={() => {
          setModalOpen(false);
          setDuplicating(false);
        }}
        onSave={handleSave}
        saving={saving}
        onDelete={handleDeleteLancamento}
        copyMode={duplicating}
        onDuplicate={(item) => {
          const copy = {
            ...item,
            descricao: item.descricao?.trim() ? `${item.descricao.trim()} (cópia)` : '',
            origemRecorrenciaId: null,
            parcelamentoId: null,
            parcelaAtual: null,
            totalParcelas: null,
          };
          setEditing(copy);
          setDuplicating(true);
        }}
      />

      <RecorrenciaModal
        open={recorrenciaModalOpen}
        recorrencia={editingRecorrencia}
        categorias={categorias}
        onClose={() => setRecorrenciaModalOpen(false)}
        onSave={handleSaveRecorrencia}
        onDelete={handleDeleteRecorrencia}
      />
    </>
  );
}

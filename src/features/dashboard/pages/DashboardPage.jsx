import { useEffect, useMemo, useState } from 'react';
import { BookOpenCheck, Home, Plus, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext.jsx';
import { getDashboardData, syncDashboardRecorrencias } from '../services/dashboardService.js';
import { repositories } from '../../../repositories/index.js';
import FinancialTotalsGrid from '../../../components/ui/FinancialTotalsGrid.jsx';
import LoadingScreen from '../../../components/ui/LoadingScreen.jsx';
import MonthNav from '../../../components/ui/MonthNav.jsx';
import Topbar from '../../../components/layout/Topbar.jsx';
import { getCurrentMonthKey } from '../../../utils/monthKey.js';
import {
  BudgetAlerts,
  UpcomingBills,
} from '../components/DashboardSections.jsx';

export default function DashboardPage() {
  const { user } = useAuth();
  const uid = user?.uid;
  const [monthKey, setMonthKey] = useState(getCurrentMonthKey());
  const [indicators, setIndicators] = useState(null);
  const [dashboardItems, setDashboardItems] = useState({ atual: [], anterior: [] });
  const [categorias, setCategorias] = useState([]);
  const [loadError, setLoadError] = useState(null);
  const [reloadToken, setReloadToken] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [orcamentos, setOrcamentos] = useState({});

  useEffect(() => {
    if (!uid) return;
    let cancelled = false;
    setLoadError(null);
    setRefreshing(true);
    (async () => {
      await repositories.categorias.ensureDefaults(uid);
      await syncDashboardRecorrencias(uid, monthKey, repositories).catch(() => null);
      const [data, categoryItems, monthlyPlan] = await Promise.all([
        getDashboardData(uid, monthKey, { dataRepositories: repositories }),
        repositories.categorias.list(uid),
        repositories.planejamento.getMensal(uid, monthKey),
      ]);
      if (cancelled) return;
      setIndicators(data.indicators);
      setDashboardItems({ atual: data.lancamentosAtual || [], anterior: data.lancamentosAnterior || [] });
      setCategorias(categoryItems);
      setOrcamentos(monthlyPlan.orcamentos ?? {});
      setRefreshing(false);
    })().catch((error) => {
      if (cancelled) return;
      setRefreshing(false);
      setLoadError(error.message || 'Não foi possível abrir seu livro-caixa.');
    });
    return () => { cancelled = true; };
  }, [uid, monthKey, reloadToken]);

  const categoriasById = useMemo(
    () => Object.fromEntries(categorias.map((c) => [c.id, c])),
    [categorias]
  );

  const progressoContas = useMemo(() => {
    const despesas = dashboardItems.atual.filter((item) => item.tipo === 'despesa');
    const pagas = despesas.filter((item) => item.status === 'pago').length;
    return { pagas, total: despesas.length, pct: despesas.length ? Math.round((pagas / despesas.length) * 100) : 0 };
  }, [dashboardItems.atual]);

  const resumoPlanejamento = useMemo(() => {
    const gastoPorCategoria = {};
    for (const item of dashboardItems.atual) {
      if (item.tipo !== 'despesa' || !item.categoriaId) continue;
      gastoPorCategoria[item.categoriaId] = (gastoPorCategoria[item.categoriaId] ?? 0) + Number(item.valor || 0);
    }
    return {
      itens: Object.entries(orcamentos)
        .filter(([, planejado]) => Number(planejado) > 0)
        .map(([categoriaId, planejado]) => ({
          id: categoriaId,
          nome: categoriasById[categoriaId]?.nome,
          planejado: Number(planejado),
          gasto: gastoPorCategoria[categoriaId] ?? 0,
          restante: Number(planejado) - (gastoPorCategoria[categoriaId] ?? 0),
        })),
    };
  }, [dashboardItems.atual, orcamentos, categoriasById]);

  const capituloVazio = dashboardItems.atual.length === 0;

  if (loadError && !indicators) {
    return (
      <>
        <Topbar title="Início" icon={Home} />
        <div className="min-h-[70vh] flex flex-col items-center justify-center gap-3 px-6 text-center">
          <p className="text-sm text-ink-500 dark:text-ink-100">{loadError}</p>
          <button
            type="button"
            onClick={() => setReloadToken((value) => value + 1)}
            className="inline-flex items-center gap-2 rounded-pill bg-ledger-500 px-4 py-2 text-sm font-medium text-white hover:bg-ledger-600"
          >
            <RefreshCw size={15} strokeWidth={2} />
            Tentar novamente
          </button>
        </div>
      </>
    );
  }

  if (!indicators) {
    return (
      <>
        <Topbar title="Início" icon={Home} />
        <LoadingScreen />
      </>
    );
  }

  return (
    <>
      <Topbar title="Início" icon={Home} />
      <div className="p-4 md:p-8 max-w-4xl mx-auto">
        <MonthNav monthKey={monthKey} onChange={setMonthKey} />
        <div className="h-5 -mt-2 mb-1 text-right" aria-live="polite">
          {refreshing && indicators && (
            <span className="inline-flex items-center gap-1.5 text-xs text-ink-300">
              <RefreshCw size={12} className="animate-spin" aria-hidden="true" />
              Atualizando…
            </span>
          )}
        </div>

        <FinancialTotalsGrid
          incomeLabel="A receber"
          incomeValue={indicators?.totalAReceber ?? 0}
          expenseLabel="A pagar"
          expenseValue={indicators?.totalAPagar ?? 0}
          expenseHint={indicators?.contasAtrasadas ? `${indicators.contasAtrasadas} atrasada(s)` : undefined}
          balanceLabel="Saldo do capítulo"
          balanceValue={indicators?.saldoMes ?? 0}
        />

        {capituloVazio && (
          <section className="ledger-card mt-4 rounded-card bg-white px-5 py-6 text-center dark:bg-ink-700">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-ledger-50 text-ledger-600">
              <BookOpenCheck size={23} strokeWidth={1.75} />
            </span>
            <h2 className="mt-3 font-chapter text-xl font-semibold text-ink-900 dark:text-ink-50">Seu capítulo está em branco</h2>
            <p className="mx-auto mt-1 max-w-sm text-sm leading-relaxed text-ink-500 dark:text-ink-100">
              Anote sua primeira conta ou receita. Não precisa de conta, login ou internet: tudo fica guardado neste aparelho.
            </p>
            <Link to="/lancamentos" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-pill bg-ledger-500 px-5 py-2.5 text-sm font-semibold text-white shadow-card transition-colors hover:bg-ledger-600">
              <Plus size={16} strokeWidth={2.25} /> Anotar primeira conta
            </Link>
          </section>
        )}

        {progressoContas.total > 0 && (
          <div className="ledger-card mt-3 rounded-card bg-white px-4 py-3 dark:bg-ink-700">
            <div className="flex items-center justify-between gap-3">
              <span className="chapter-label text-ink-500 dark:text-ink-300">Contas do capítulo</span>
              <span className="money text-xs font-semibold text-ledger-700 dark:text-ledger-400">
                {progressoContas.pagas}/{progressoContas.total} pagas · {progressoContas.pct}%
              </span>
            </div>
            <div
              className="mt-2 h-2 overflow-hidden rounded-pill bg-ink-50 dark:bg-ink-900"
              role="progressbar"
              aria-valuenow={progressoContas.pct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progresso de contas pagas do mês"
            >
              <div className="h-full rounded-pill bg-ledger-500 transition-all" style={{ width: `${progressoContas.pct}%` }} />
            </div>
          </div>
        )}

        <UpcomingBills items={dashboardItems.atual} categoriasById={categoriasById} />
        <BudgetAlerts resumo={resumoPlanejamento} />
      </div>
    </>
  );
}

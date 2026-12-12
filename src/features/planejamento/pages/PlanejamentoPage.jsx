import { useEffect, useMemo, useState } from 'react';
import { CalendarRange } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext.jsx';
import Topbar from '../../../components/layout/Topbar.jsx';
import LoadingScreen from '../../../components/ui/LoadingScreen.jsx';
import MonthNav from '../../../components/ui/MonthNav.jsx';
import { getCurrentMonthKey } from '../../../utils/monthKey.js';
import { repositories } from '../../../repositories/index.js';
import { calcularOrcamentos, calcularPrevisao } from '../utils/planejamento.js';
import { PlanSummary, PlanSection, ClosingSection } from '../components/PlanejamentoSections.jsx';
import { calcularFechamento } from '../utils/fechamento.js';
import FeedbackMessage from '../../../components/ui/FeedbackMessage.jsx';

export default function PlanejamentoPage() {
  const { user } = useAuth();
  const uid = user?.uid;
  const [monthKey, setMonthKey] = useState(getCurrentMonthKey());
  const [lancamentos, setLancamentos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [planejamento, setPlanejamento] = useState({ saldoInicial: 0, orcamentos: {} });
  const [saldoInput, setSaldoInput] = useState('0');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [fechamento, setFechamento] = useState(null);
  const [saldoReal, setSaldoReal] = useState('');
  const [closingNotes, setClosingNotes] = useState('');
  const [carryPending, setCarryPending] = useState(false);

  useEffect(() => {
    if (!uid) return;
    let cancelled = false;
    setLoading(true);

    Promise.all([
      repositories.lancamentos.listAll(uid),
      repositories.recorrencias.list(uid),
      repositories.categorias.ensureDefaults(uid),
      repositories.planejamento.getMensal(uid, monthKey),
      repositories.fechamentos.get(uid, monthKey),
    ]).then(async ([allItems, recurrenceItems, categoryItems, monthlyPlan, monthlyClosing]) => {
      const generated = await repositories.recorrencias.ensureGeneratedForMonth(uid, monthKey, recurrenceItems);
      const finalItems = generated ? await repositories.lancamentos.listAll(uid) : allItems;
      if (cancelled) return;
      setLancamentos(finalItems);
      setCategorias(categoryItems);
      setPlanejamento(monthlyPlan);
      setSaldoInput(String(monthlyPlan.saldoInicial));
      setFechamento(monthlyClosing);
      setSaldoReal(monthlyClosing ? String(monthlyClosing.saldoReal) : '');
      setClosingNotes(monthlyClosing?.observacoes || '');
      setLoading(false);
    }).catch(() => {
      if (!cancelled) setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [uid, monthKey]);

  const forecast = useMemo(
    () => calcularPrevisao(lancamentos, monthKey, planejamento.saldoInicial),
    [lancamentos, monthKey, planejamento.saldoInicial]
  );
  const budgets = useMemo(
    () => calcularOrcamentos(lancamentos, categorias, planejamento.orcamentos, monthKey),
    [lancamentos, categorias, planejamento.orcamentos, monthKey]
  );
  const closingSummary = useMemo(
    () => calcularFechamento(lancamentos, monthKey, planejamento.saldoInicial),
    [lancamentos, monthKey, planejamento.saldoInicial]
  );
  async function handleSaveSaldo() {
    setSaving('saldo');
    setFeedback(null);
    try {
      const value = Number(saldoInput) || 0;
      await repositories.planejamento.setSaldoInicial(uid, monthKey, value);
      setPlanejamento((current) => ({ ...current, saldoInicial: value }));
      setFeedback({ message: 'Pronto: começo do mês atualizado.', error: false });
    } catch (error) {
      setFeedback({ message: `Não foi possível salvar: ${error.message}`, error: true });
    } finally {
      setSaving(null);
    }
  }

  async function handleSaveBudget(categoryId, value) {
    setSaving(categoryId);
    setFeedback(null);
    try {
      const orcamentos = await repositories.planejamento.setOrcamentoCategoria(
        uid,
        monthKey,
        categoryId,
        value,
        planejamento.orcamentos
      );
      setPlanejamento((current) => ({ ...current, orcamentos }));
      setFeedback({ message: 'Plano salvo.', error: false });
    } catch (error) {
      setFeedback({ message: 'Não foi possível salvar o plano. Tente de novo.', error: true });
    } finally {
      setSaving(null);
    }
  }

  async function handleCloseMonth() {
    setSaving('fechamento');
    try {
      const saved = await repositories.fechamentos.fechar(uid, monthKey, closingSummary, Number(saldoReal), closingNotes, carryPending);
      setFechamento(saved);
      if (carryPending) setLancamentos(await repositories.lancamentos.listAll(uid));
    } finally {
      setSaving(null);
    }
  }

  if (loading) {
    return (
      <>
        <Topbar title="Planejar" icon={CalendarRange} />
        <LoadingScreen />
      </>
    );
  }

  return (
    <>
      <Topbar title="Planejar" icon={CalendarRange} />
      <div className="mx-auto max-w-4xl p-4 pb-10 md:p-8">
        <MonthNav monthKey={monthKey} onChange={setMonthKey} />
        <FeedbackMessage message={feedback?.message} error={feedback?.error} className="mb-4" />
        <PlanSummary
          entra={forecast.saldoInicial + forecast.receitasPrevistas}
          planejado={budgets.reduce((total, item) => total + item.limite, 0)}
          livre={forecast.saldoInicial + forecast.receitasPrevistas - budgets.reduce((total, item) => total + item.limite, 0)}
          saldoInput={saldoInput}
          onSaldoInputChange={setSaldoInput}
          onSaveSaldo={handleSaveSaldo}
          saving={saving === 'saldo'}
        />
        <PlanSection items={budgets} onSave={handleSaveBudget} savingCategory={saving} />
        <details className="mt-8 rounded-card border border-ink-100 bg-white px-4 py-3 dark:border-ink-700 dark:bg-ink-700">
          <summary className="cursor-pointer list-none text-sm font-semibold text-ink-500 underline decoration-ink-200 underline-offset-4 hover:text-ink-900 dark:text-ink-100">
            {fechamento ? 'Ver o fechamento deste mês' : 'Fechar o mês (quando ele acabar)'}
          </summary>
          <div className="mt-4">
        <ClosingSection
          summary={closingSummary}
          saved={fechamento}
          saldoReal={saldoReal}
          onSaldoRealChange={setSaldoReal}
          notes={closingNotes}
          onNotesChange={setClosingNotes}
          carryPending={carryPending}
          onCarryPendingChange={setCarryPending}
          onCloseMonth={handleCloseMonth}
          saving={saving === 'fechamento'}
        />
          </div>
        </details>
      </div>
    </>
  );
}

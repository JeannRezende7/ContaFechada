import { useEffect, useMemo, useState } from 'react';
import { CalendarRange } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext.jsx';
import Topbar from '../../../components/layout/Topbar.jsx';
import LoadingScreen from '../../../components/ui/LoadingScreen.jsx';
import MonthNav from '../../../components/ui/MonthNav.jsx';
import { getCurrentMonthKey } from '../../../utils/monthKey.js';
import { repositories } from '../../../repositories/index.js';
import { calcularOrcamentos, calcularPrevisao } from '../utils/planejamento.js';
import { BudgetsSection, ForecastSection, ClosingSection } from '../components/PlanejamentoSections.jsx';
import { calcularFechamento } from '../utils/fechamento.js';
import FeedbackMessage from '../../../components/ui/FeedbackMessage.jsx';

const TABS = [
  { id: 'resumo', label: 'Resumo' },
  { id: 'limites', label: 'Limites' },
  { id: 'fechamento', label: 'Fechar mês' },
];

export default function PlanejamentoPage() {
  const { user } = useAuth();
  const uid = user?.uid;
  const [monthKey, setMonthKey] = useState(getCurrentMonthKey());
  const [tab, setTab] = useState('resumo');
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
      setFeedback({ message: 'Saldo inicial atualizado.', error: false });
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
      setFeedback({ message: 'Planejamento da categoria salvo.', error: false });
    } catch (error) {
      setFeedback({ message: `Não foi possível salvar o planejamento: ${error.message}`, error: true });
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
        <Topbar title="Planejar o mês" icon={CalendarRange} />
        <LoadingScreen />
      </>
    );
  }

  return (
    <>
      <Topbar title="Planejar o mês" icon={CalendarRange} />
      <div className="p-4 md:p-8 max-w-4xl mx-auto">
        <MonthNav monthKey={monthKey} onChange={setMonthKey} />
        <FeedbackMessage message={feedback?.message} error={feedback?.error} className="mb-4" />
        <div className="mb-5 grid grid-cols-3 gap-1 rounded-pill bg-ink-50 p-1 dark:bg-ink-900" role="tablist" aria-label="Planejamento do mês">
          {TABS.map((item) => (
            <button
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`rounded-pill px-2 py-2.5 text-sm font-semibold transition-colors ${
                tab === item.id
                  ? 'bg-ledger-500 text-white shadow-card'
                  : 'text-ink-500 hover:text-ledger-700 dark:text-ink-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'resumo' && (
          <ForecastSection
            forecast={forecast}
            saldoInput={saldoInput}
            onSaldoInputChange={setSaldoInput}
            onSaveSaldo={handleSaveSaldo}
            saving={saving === 'saldo'}
          />
        )}
        {tab === 'limites' && (
          <BudgetsSection items={budgets} onSave={handleSaveBudget} savingCategory={saving} />
        )}
        {tab === 'fechamento' && (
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
        )}
      </div>
    </>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Clock, CalendarClock, AlertTriangle, CheckCircle2, ChevronDown } from 'lucide-react';

// Carimbos do livro-caixa: tinta translúcida sobre o papel, borda na cor do
// status. O texto mantém contraste alto; a cor nunca é o único sinal (ícone
// + palavra acompanham).
const STATUS_CONFIG = {
  pendente: { label: 'A pagar', icon: Clock, className: 'bg-ink-500/10 text-ink-500 dark:text-ink-100' },
  agendado: { label: 'Agendado', icon: CalendarClock, className: 'bg-pending-400/20 text-pending-700 dark:text-pending-400' },
  atrasado: { label: 'Atrasado', icon: AlertTriangle, className: 'bg-signal-500/10 text-signal-600 dark:text-signal-400' },
  pago: { label: 'Pago', icon: CheckCircle2, className: 'bg-ledger-500/10 text-ledger-700 dark:text-ledger-400' },
  recebido: { label: 'Recebido', icon: CheckCircle2, className: 'bg-ledger-500/10 text-ledger-700 dark:text-ledger-400' },
  venceHoje: { label: 'Vence hoje', icon: CalendarClock, className: 'bg-pending-400/25 text-pending-700 dark:text-pending-400' },
};

/** Local YYYY-MM-DD for "vence hoje" — never UTC, the due date is a local day. */
function todayKey() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/** A despesa settles as "Pago", a receita as "Recebido" — never both on the same item. */
function optionsFor(tipo) {
  return ['pendente', 'agendado', 'atrasado', tipo === 'receita' ? 'recebido' : 'pago'];
}

/** Tap to open a small popover and pick a status — no native <select> chrome. */
export default function StatusBadge({ status, tipo, onChange, dueDate }) {
  // "Vence hoje" é só o carimbo de exibição: o status salvo continua
  // pendente/agendado e as opções do seletor não mudam.
  const displayStatus =
    (status === 'pendente' || status === 'agendado') && dueDate && dueDate === todayKey()
      ? 'venceHoje'
      : status;
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const config = STATUS_CONFIG[displayStatus] ?? STATUS_CONFIG.pendente;
  const label = displayStatus === 'pendente' && tipo === 'receita' ? 'A receber' : config.label;
  const Icon = config.icon;
  const options = optionsFor(tipo);

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(e) {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  function pick(key) {
    onChange(key);
    setOpen(false);
  }

  return (
    <div ref={rootRef} className={`relative ${open ? 'z-50' : ''}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`stamp stamp-compact flex items-center gap-1 px-1.5 py-1.5 md:gap-1.5 md:px-2 md:py-2 transition-colors ${config.className}`}
      >
        <Icon size={12} strokeWidth={2.25} className="md:w-3.5 md:h-3.5" />
        {label}
        <ChevronDown size={12} strokeWidth={2.25} className={`md:w-3.5 md:h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div role="listbox" aria-label="Status do lançamento" className="absolute right-0 z-50 mt-1.5 w-36 rounded-xl border border-ink-100 bg-white dark:bg-ink-700 shadow-card-hover p-1.5 flex flex-col gap-0.5">
          {options.map((key) => {
            const opt = STATUS_CONFIG[key];
            const OptIcon = opt.icon;
            return (
              <button
                key={key}
                type="button"
                onClick={() => pick(key)}
                role="option"
                aria-selected={key === status}
                className={`flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs font-medium text-left transition-colors ${
                  key === status ? opt.className : 'text-ink-500 hover:bg-ink-50 dark:hover:bg-ink-900'
                }`}
              >
                <OptIcon size={13} strokeWidth={2.25} />
                {opt.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

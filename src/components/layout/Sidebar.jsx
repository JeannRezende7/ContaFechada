import { NavLink } from 'react-router-dom';
import { CalendarRange, Home, Receipt, Settings, Tag } from 'lucide-react';
import BrandIcon from '../ui/BrandIcon.jsx';

const ITEMS = [
  { to: '/', label: 'Início', shortLabel: 'Início', icon: Home, tab: 'bg-ledger-500' },
  { to: '/lancamentos', label: 'Contas', shortLabel: 'Contas', icon: Receipt, tab: 'bg-clay-500' },
  { to: '/planejamento', label: 'Planejar', shortLabel: 'Planejar', icon: CalendarRange, tab: 'bg-pending-400' },
  { to: '/categorias', label: 'Categorias', shortLabel: 'Categ.', icon: Tag, tab: 'bg-mint-500' },
  { to: '/opcoes', label: 'Opções e backup', shortLabel: 'Opções', icon: Settings, tab: 'bg-ink-500' },
];

/**
 * Menu lateral de divisória: abas coloridas saindo da lombada do livro,
 * no celular e no computador. Sem menu inferior.
 */
export default function Sidebar() {
  return (
    <aside className="book-spine sticky top-0 z-20 flex h-dvh w-16 shrink-0 flex-col bg-ink-900 py-4 pl-[env(safe-area-inset-left)] text-paper md:w-64 md:px-4 md:py-6 lg:w-72 lg:px-5 lg:py-8">
      <div className="mb-6 flex items-center justify-center gap-2.5 px-1 md:mb-2 md:justify-start md:px-2">
        <BrandIcon size={36} className="h-8 w-8 shrink-0 lg:h-9 lg:w-9" />
        <span className="hidden font-chapter text-lg font-semibold tracking-tight md:block lg:text-xl">Conta Fechada</span>
      </div>
      <p className="mb-8 hidden px-2 text-xs leading-relaxed text-ink-100/80 md:block">
        Seu livro-caixa mensal, capítulo a capítulo. Tudo fica neste aparelho.
      </p>
      <nav className="flex flex-col gap-2 md:gap-1.5" aria-label="Principal">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              aria-label={item.label}
              className={({ isActive }) =>
                `divider-tab group relative flex min-h-14 flex-col items-center justify-center gap-1 rounded-r-xl py-2 pl-1 pr-2 text-paper transition-all md:min-h-11 md:flex-row md:justify-start md:gap-3 md:rounded-r-pill md:rounded-l-md md:px-3.5 md:py-2.5 md:text-sm md:font-medium lg:py-3 lg:text-base ${
                  isActive
                    ? 'bg-paper font-semibold text-ink-900 shadow-card'
                    : `${item.tab} opacity-80 hover:opacity-100 md:bg-transparent md:text-ink-100 md:opacity-100 md:hover:bg-white/10`
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-1/2 h-8 w-1 -translate-y-1/2 rounded-r-pill md:hidden ${isActive ? item.tab : 'bg-white/35'}`}
                  />
                  <Icon size={19} strokeWidth={isActive ? 2.25 : 1.75} className="shrink-0 lg:h-5 lg:w-5" />
                  <span className="max-w-full truncate text-[0.625rem] font-semibold leading-none md:hidden">{item.shortLabel}</span>
                  <span className="hidden truncate md:block">{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>
      <p className="mt-auto hidden px-2 pt-8 text-[11px] leading-relaxed text-ink-100/70 md:block">
        Sem conta e sem nuvem. Faça backup manual em Opções quando quiser guardar uma cópia.
      </p>
    </aside>
  );
}

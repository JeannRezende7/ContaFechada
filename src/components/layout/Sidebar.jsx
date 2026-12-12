import { NavLink } from 'react-router-dom';
import { CalendarRange, Home, Receipt, Settings, Tag } from 'lucide-react';
import BrandIcon from '../ui/BrandIcon.jsx';

const ITEMS = [
  { to: '/', label: 'Início', icon: Home },
  { to: '/lancamentos', label: 'Contas', icon: Receipt },
  { to: '/planejamento', label: 'Planejar o mês', icon: CalendarRange },
  { to: '/categorias', label: 'Categorias', icon: Tag },
  { to: '/opcoes', label: 'Opções e backup', icon: Settings },
];

/** Desktop: lombada do livro-caixa. Mobile usa BottomNav. */
export default function Sidebar() {
  return (
    <aside className="book-spine hidden min-h-screen bg-ink-900 px-4 py-6 text-paper md:flex md:w-64 md:shrink-0 md:flex-col lg:w-72 lg:px-5 lg:py-8">
      <div className="flex items-center gap-2.5 mb-2 px-2">
        <BrandIcon size={36} className="w-8 h-8 lg:w-9 lg:h-9 shrink-0" />
        <span className="font-chapter text-lg lg:text-xl font-semibold tracking-tight">Conta Fechada</span>
      </div>
      <p className="mb-8 px-2 text-xs leading-relaxed text-ink-100/80">
        Seu livro-caixa mensal, capítulo a capítulo. Tudo fica neste aparelho.
      </p>
      <nav className="flex flex-col gap-1 lg:gap-1.5" aria-label="Principal">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-r-pill rounded-l-md px-3.5 py-2.5 lg:py-3 text-sm lg:text-base font-medium transition-colors ${
                  isActive ? 'bg-paper text-ink-900 shadow-card' : 'text-ink-100 hover:bg-white/10'
                }`
              }
            >
              <Icon size={18} strokeWidth={1.75} className="lg:w-5 lg:h-5" />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
      <p className="mt-auto px-2 pt-8 text-[11px] leading-relaxed text-ink-100/70">
        Sem conta e sem nuvem. Faça backup manual em Opções quando quiser guardar uma cópia.
      </p>
    </aside>
  );
}

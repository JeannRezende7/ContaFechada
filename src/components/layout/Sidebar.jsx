import { NavLink } from 'react-router-dom';
import { CalendarRange, Home, Receipt, Settings, Tag } from 'lucide-react';
import BrandIcon from '../ui/BrandIcon.jsx';

const ITEMS = [
  { to: '/', label: 'Início', icon: Home, prefetch: () => import('../../features/dashboard/pages/DashboardPage.jsx') },
  { to: '/lancamentos', label: 'Contas', icon: Receipt, prefetch: () => import('../../features/lancamentos/pages/LancamentosPage.jsx') },
  { to: '/planejamento', label: 'Planejar o mês', icon: CalendarRange, prefetch: () => import('../../features/planejamento/pages/PlanejamentoPage.jsx') },
  { to: '/categorias', label: 'Categorias', icon: Tag, prefetch: () => import('../../features/categorias/pages/CategoriasPage.jsx') },
  { to: '/opcoes', label: 'Opções e backup', icon: Settings, prefetch: () => import('../../features/opcoes/pages/OpcoesPage.jsx') },
];

/** Desktop: barra lateral clássica na lombada do livro-caixa. Celular usa BottomNav. */
export default function Sidebar() {
  return (
    <aside data-sidebar className="book-spine sticky top-0 hidden h-dvh shrink-0 bg-ink-900 px-4 py-6 text-paper md:flex md:w-64 md:flex-col lg:w-72 lg:px-5 lg:py-8">
      <div className="mb-2 flex items-center gap-2.5 px-2">
        <BrandIcon size={36} className="h-8 w-8 shrink-0 lg:h-9 lg:w-9" />
        <span className="font-chapter text-lg font-semibold tracking-tight lg:text-xl">Conta Fechada</span>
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
              onMouseEnter={() => { item.prefetch().catch(() => {}); }}
              onFocus={() => { item.prefetch().catch(() => {}); }}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-l-md rounded-r-pill px-3.5 py-2.5 text-sm font-medium transition-colors lg:py-3 lg:text-base ${
                  isActive ? 'bg-paper text-ink-900 shadow-card' : 'text-ink-100 hover:bg-white/10'
                }`
              }
            >
              <Icon size={18} strokeWidth={1.75} className="shrink-0 lg:h-5 lg:w-5" />
              <span className="truncate">{item.label}</span>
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

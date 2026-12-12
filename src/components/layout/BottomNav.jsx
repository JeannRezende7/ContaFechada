import { NavLink } from 'react-router-dom';
import { CalendarRange, Home, Receipt, Settings, Tag } from 'lucide-react';

const ITEMS = [
  { to: '/', label: 'Início', icon: Home, prefetch: () => import('../../features/dashboard/pages/DashboardPage.jsx') },
  { to: '/lancamentos', label: 'Contas', icon: Receipt, prefetch: () => import('../../features/lancamentos/pages/LancamentosPage.jsx') },
  { to: '/planejamento', label: 'Planejar', icon: CalendarRange, prefetch: () => import('../../features/planejamento/pages/PlanejamentoPage.jsx') },
  { to: '/categorias', label: 'Categ.', ariaLabel: 'Categorias', icon: Tag, prefetch: () => import('../../features/categorias/pages/CategoriasPage.jsx') },
  { to: '/opcoes', label: 'Opções', icon: Settings, prefetch: () => import('../../features/opcoes/pages/OpcoesPage.jsx') },
];

/**
 * Menu inferior do celular (< md). Desktop usa <Sidebar />.
 * Cinco itens em colunas iguais, rótulo curto truncável e safe-area:
 * nada quebra nem cobre o conteúdo (o layout reserva o padding inferior).
 */
export default function BottomNav() {
  return (
    <nav
      data-bottom-navigation
      aria-label="Principal"
      className="ledger-bottom-nav fixed bottom-0 left-0 right-0 z-20 flex bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur dark:bg-ink-900/95 md:hidden"
    >
      {ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            aria-label={item.ariaLabel || item.label}
            onMouseEnter={() => { item.prefetch().catch(() => {}); }}
            onFocus={() => { item.prefetch().catch(() => {}); }}
            onTouchStart={() => { item.prefetch().catch(() => {}); }}
            className={({ isActive }) =>
              `flex min-w-0 flex-1 flex-col items-center gap-1 px-0.5 py-2 font-medium ${
                isActive ? 'text-ink-900 dark:text-paper' : 'text-ink-500 dark:text-ink-300'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`flex h-7 w-11 max-w-full items-center justify-center rounded-[9px] transition-colors ${
                    isActive ? 'bg-ink text-paper shadow-card dark:bg-paper dark:text-ink-900' : ''
                  }`}
                >
                  <Icon size={19} strokeWidth={isActive ? 2.25 : 1.75} />
                </span>
                {/* 0.625rem de propósito: text-[10px] é forçado a 14px no CSS global e quebrava o menu */}
                <span className="w-full truncate text-center text-[0.625rem] leading-none">{item.label}</span>
              </>
            )}
          </NavLink>
        );
      })}
    </nav>
  );
}

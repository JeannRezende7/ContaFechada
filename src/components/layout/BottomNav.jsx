import { NavLink } from 'react-router-dom';
import { CalendarRange, Home, Receipt } from 'lucide-react';

const ITEMS = [
  {
    to: '/',
    label: 'Início',
    chapter: 'Cap. 1',
    icon: Home,
    tabClass: 'chapter-tab-home',
    prefetch: () => import('../../features/dashboard/pages/DashboardPage.jsx'),
  },
  {
    to: '/lancamentos',
    label: 'Contas',
    chapter: 'Cap. 2',
    icon: Receipt,
    tabClass: 'chapter-tab-contas',
    prefetch: () => import('../../features/lancamentos/pages/LancamentosPage.jsx'),
  },
  {
    to: '/planejamento',
    label: 'Planejar',
    chapter: 'Cap. 3',
    icon: CalendarRange,
    tabClass: 'chapter-tab-planejar',
    prefetch: () => import('../../features/planejamento/pages/PlanejamentoPage.jsx'),
  },
];

/**
 * Abas de capítulo coloridas saindo da base da página, como divisórias
 * de fichário — a ideia A do protótipo, embaixo. Só as três áreas do
 * dia a dia: Categorias mora dentro de Opções e Opções fica no topo,
 * ao lado do modo noturno. No desktop as abas ficam centradas, na
 * largura da folha.
 */
export default function BottomNav() {
  return (
    <nav
      data-bottom-navigation
      aria-label="Capítulos do livro-caixa"
      className="ledger-chapter-tabs fixed bottom-0 left-0 right-0 z-20 px-2 pb-[env(safe-area-inset-bottom)] sm:px-4"
    >
      <div className="mx-auto flex max-w-2xl items-end gap-1.5 sm:gap-2.5">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              aria-label={item.label}
              onMouseEnter={() => { item.prefetch().catch(() => {}); }}
              onFocus={() => { item.prefetch().catch(() => {}); }}
              onTouchStart={() => { item.prefetch().catch(() => {}); }}
              className={({ isActive }) =>
                `chapter-tab ${item.tabClass} ${isActive ? 'chapter-tab-active' : ''}`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="chapter-tab-chapter" aria-hidden="true">{item.chapter}</span>
                  <span className="flex min-w-0 items-center gap-1.5">
                    <Icon size={17} strokeWidth={isActive ? 2.25 : 1.75} className="shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}

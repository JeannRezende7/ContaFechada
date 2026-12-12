import { Suspense, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar.jsx';
import LoadingScreen from '../components/ui/LoadingScreen.jsx';
import RouteErrorBoundary from '../components/ui/RouteErrorBoundary.jsx';
import { readSidebarCollapsed, writeSidebarCollapsed } from '../components/layout/sidebarState.js';

/**
 * Layout do modo simples: sem anúncios, onboarding, Premium ou sync.
 * O Suspense e o limite de erro ficam DENTRO do layout, em volta só do
 * conteúdo: ao trocar de menu, a barra lateral continua na tela e só a
 * página mostra o carregamento — nunca a tela toda branca.
 */
export default function AppLayout() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(() => readSidebarCollapsed());

  function toggleCollapsed() {
    setCollapsed((value) => {
      writeSidebarCollapsed(!value);
      return !value;
    });
  }

  return (
    <div className="ledger-shell flex min-h-screen bg-paper text-ink-900 dark:bg-ink-900 dark:text-ink-50 selection:bg-ledger-200">
      <Sidebar collapsed={collapsed} onToggleCollapsed={toggleCollapsed} />
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none fixed inset-0 -z-10 flex items-center justify-center overflow-hidden ${
          collapsed ? 'left-14 md:left-16' : 'left-16 md:left-64 lg:left-72'
        }`}
      >
        <span className="font-chapter text-[22vw] md:text-[13vw] font-bold text-ink-900/[0.025] dark:text-white/[0.04] whitespace-nowrap -rotate-12">
          Conta Fechada
        </span>
      </div>
      <div data-app-content className="min-w-0 flex-1 overflow-x-clip">
        <RouteErrorBoundary key={location.pathname}>
          <Suspense fallback={<LoadingScreen />}>
            <Outlet />
          </Suspense>
        </RouteErrorBoundary>
      </div>
    </div>
  );
}

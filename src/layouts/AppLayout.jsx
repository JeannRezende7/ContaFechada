import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar.jsx';
import BottomNav from '../components/layout/BottomNav.jsx';
import LoadingScreen from '../components/ui/LoadingScreen.jsx';
import RouteErrorBoundary from '../components/ui/RouteErrorBoundary.jsx';

/**
 * Layout do modo simples: sem anúncios, onboarding, Premium ou sync.
 * Navegação anterior restaurada: menu inferior no celular e barra
 * lateral clássica no desktop. O Suspense e o limite de erro ficam
 * DENTRO do layout, em volta só do conteúdo: ao trocar de menu, a
 * navegação continua na tela — nunca a tela toda branca.
 */
export default function AppLayout() {
  const location = useLocation();
  return (
    <div className="ledger-shell flex min-h-screen bg-paper text-ink-900 dark:bg-ink-900 dark:text-ink-50 selection:bg-ledger-200">
      <Sidebar />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none fixed inset-0 -z-10 flex items-center justify-center overflow-hidden md:left-64 lg:left-72"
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
      <BottomNav />
    </div>
  );
}

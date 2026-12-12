import { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoadingScreen from '../components/ui/LoadingScreen.jsx';
import RouteErrorBoundary from '../components/ui/RouteErrorBoundary.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import AppLayout from '../layouts/AppLayout.jsx';
import { lazyWithRetry } from '../utils/lazyWithRetry.js';

const DashboardPage = lazyWithRetry(() => import('../features/dashboard/pages/DashboardPage.jsx'));
const LancamentosPage = lazyWithRetry(() => import('../features/lancamentos/pages/LancamentosPage.jsx'));
const CategoriasPage = lazyWithRetry(() => import('../features/categorias/pages/CategoriasPage.jsx'));
const PlanejamentoPage = lazyWithRetry(() => import('../features/planejamento/pages/PlanejamentoPage.jsx'));
const OpcoesPage = lazyWithRetry(() => import('../features/opcoes/pages/OpcoesPage.jsx'));
const TermosPage = lazyWithRetry(() => import('../features/legal/pages/TermosPage.jsx'));
const PrivacidadePage = lazyWithRetry(() => import('../features/legal/pages/PrivacidadePage.jsx'));
const DownloadAppPage = __NATIVE_ANDROID_BUILD__
  ? null
  : lazyWithRetry(() => import('../features/download/pages/DownloadAppPage.jsx'));

/**
 * Rotas do modo simples/local.
 * Login, Premium, anúncios, admin, gestor, metas, valor livre, relatórios,
 * busca global e sincronização ficam fora da UI. O código antigo permanece
 * no repositório; URLs antigas voltam para o início em vez de quebrar.
 */
export default function AppRoutes() {
  // Sem Suspense/limite de erro em volta de tudo: eles vivem dentro do
  // AppLayout, para a barra lateral não sumir (tela branca) ao trocar de menu.
  return (
    <Routes>
          <Route path="/termos" element={<RouteErrorBoundary><Suspense fallback={<LoadingScreen />}><TermosPage /></Suspense></RouteErrorBoundary>} />
          <Route path="/privacidade" element={<RouteErrorBoundary><Suspense fallback={<LoadingScreen />}><PrivacidadePage /></Suspense></RouteErrorBoundary>} />
          {!__NATIVE_ANDROID_BUILD__ && <Route path="/baixar-app" element={<RouteErrorBoundary><Suspense fallback={<LoadingScreen />}><DownloadAppPage /></Suspense></RouteErrorBoundary>} />}

          <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/resumo" element={<Navigate to="/" replace />} />
            <Route path="/lancamentos" element={<LancamentosPage />} />
            <Route path="/categorias" element={<CategoriasPage />} />
            <Route path="/planejamento" element={<PlanejamentoPage />} />
            <Route path="/opcoes" element={<OpcoesPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

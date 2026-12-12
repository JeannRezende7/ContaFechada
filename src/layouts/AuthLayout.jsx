import { Outlet } from 'react-router-dom';
import BrandIcon from '../components/ui/BrandIcon.jsx';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-ink-900 to-ink-700 flex items-center justify-center px-4 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[max(2.5rem,env(safe-area-inset-top))]">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <BrandIcon size={56} className="w-14 h-14 shadow-pop mb-4" />
          <span className="font-chapter text-3xl font-semibold text-paper tracking-tight">
            Livro de Contas
          </span>
          <p className="text-ink-100 text-sm mt-1.5">Seu livro-caixa mensal, capítulo a capítulo</p>
        </div>
        <div className="ledger-card bg-paper text-ink-900 dark:bg-ink-700 dark:text-ink-50 rounded-card shadow-pop p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

import { Eye, EyeOff, Settings, Sun, Moon } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext.jsx';
import { usePrivacy } from '../../contexts/PrivacyContext.jsx';

export default function Topbar({ title, icon: Icon }) {
  const { theme, toggleTheme } = useTheme();
  const privacy = usePrivacy();

  return (
    <header className="ledger-topbar sticky top-0 z-10 flex items-center justify-between bg-paper/95 px-3 pb-3 sm:px-4 pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur dark:bg-ink-900/95 md:px-8 md:py-5">
      <div className="flex min-w-0 items-center gap-2">
        <h1 className="flex min-w-0 items-center gap-2 truncate font-chapter text-lg font-semibold text-ink-900 dark:text-ink-50 md:text-2xl">
          {Icon && <Icon size={20} strokeWidth={1.75} className="hidden shrink-0 text-ink-500 dark:text-ink-100 sm:block md:h-6 md:w-6" />}
          <span className="truncate">{title}</span>
        </h1>
      </div>
      <div className="flex items-center gap-1 sm:gap-2 md:gap-3">
        <button onClick={privacy.toggle} aria-label={privacy.enabled ? 'Mostrar valores' : 'Ocultar valores'} className="flex h-11 w-11 items-center justify-center rounded-[10px] text-ink-500 transition-colors hover:bg-paper-dim hover:text-ink-900 dark:text-ink-100 dark:hover:bg-ink-700">
          {privacy.enabled ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
        <NavLink
          to="/opcoes"
          aria-label="Opções"
          title="Opções"
          onMouseEnter={() => { import('../../features/opcoes/pages/OpcoesPage.jsx').catch(() => {}); }}
          onFocus={() => { import('../../features/opcoes/pages/OpcoesPage.jsx').catch(() => {}); }}
          onTouchStart={() => { import('../../features/opcoes/pages/OpcoesPage.jsx').catch(() => {}); }}
          className={({ isActive }) =>
            `flex h-11 w-11 items-center justify-center rounded-[10px] transition-colors ${
              isActive
                ? 'bg-ink text-paper shadow-card dark:bg-paper dark:text-ink-900'
                : 'text-ink-500 hover:bg-paper-dim hover:text-ink-900 dark:text-ink-100 dark:hover:bg-ink-700'
            }`
          }
        >
          <Settings size={18} strokeWidth={1.75} className="md:w-5 md:h-5" />
        </NavLink>
        <button
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
          className="flex h-11 w-11 items-center justify-center rounded-[10px] text-ink-500 transition-colors hover:bg-paper-dim hover:text-ink-900 dark:text-ink-100 dark:hover:bg-ink-700"
        >
          {theme === 'dark' ? (
            <Sun size={18} strokeWidth={1.75} className="md:w-5 md:h-5" />
          ) : (
            <Moon size={18} strokeWidth={1.75} className="md:w-5 md:h-5" />
          )}
        </button>


      </div>
    </header>
  );
}

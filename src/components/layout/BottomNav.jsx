import { NavLink } from 'react-router-dom';
import { CalendarRange, Home, Receipt, Settings } from 'lucide-react';

const ITEMS = [
  { to: '/', label: 'Início', icon: Home },
  { to: '/lancamentos', label: 'Contas', icon: Receipt },
  { to: '/planejamento', label: 'Planejar', icon: CalendarRange },
  { to: '/opcoes', label: 'Opções', icon: Settings },
];

/** Visible on mobile only (< md). Desktop uses <Sidebar /> instead. */
export default function BottomNav() {
  return (
    <nav
      data-bottom-navigation
      className="ledger-bottom-nav md:hidden fixed bottom-0 left-0 right-0 bg-paper/95 dark:bg-ink-900/95 backdrop-blur
                 flex justify-around pb-[env(safe-area-inset-bottom)] z-20"
    >
      {ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex flex-1 min-w-0 flex-col items-center gap-1 py-2.5 px-0.5 text-[10px] font-medium ${
                isActive ? 'text-ink-900 dark:text-paper' : 'text-ink-500 dark:text-ink-300'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`flex items-center justify-center h-7 w-11 rounded-[9px] transition-colors ${
                    isActive ? 'bg-ink text-paper shadow-card dark:bg-paper dark:text-ink-900' : ''
                  }`}
                >
                  <Icon size={19} strokeWidth={isActive ? 2.25 : 1.75} />
                </span>
                {item.label}
              </>
            )}
          </NavLink>
        );
      })}
    </nav>
  );
}

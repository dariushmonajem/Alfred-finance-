import { NavLink } from 'react-router-dom';
import { BarChart3, CalendarDays, Home, MoreHorizontal } from 'lucide-react';
import { cn } from '../../lib/cn';

const TABS = [
  { to: '/', label: 'خانه', Icon: Home },
  { to: '/calendar', label: 'تقویم', Icon: CalendarDays },
  { to: '/reports', label: 'گزارش‌ها', Icon: BarChart3 },
  { to: '/more', label: 'بیشتر', Icon: MoreHorizontal },
];

export function BottomNav() {
  return (
    <nav
      aria-label="ناوبری اصلی"
      className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-surface/90 backdrop-blur"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {TABS.map(({ to, label, Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                cn(
                  'flex h-16 flex-col items-center justify-center gap-1 text-xs transition-colors',
                  isActive ? 'text-primary' : 'text-muted hover:text-ink',
                )
              }
            >
              <Icon size={22} aria-hidden />
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

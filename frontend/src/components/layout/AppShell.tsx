import { Outlet } from 'react-router-dom';
import { BottomNav } from './BottomNav';

export function AppShell() {
  return (
    <div className="mx-auto min-h-full max-w-md">
      {/* bottom padding = nav height (4rem) + the phone's safe area */}
      <main className="px-5 pt-5" style={{ paddingBottom: 'calc(5.5rem + env(safe-area-inset-bottom))' }}>
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}

import { Outlet } from 'react-router-dom';
import { Sidebar, MobileNav } from '../components/Sidebar';

/**
 * DashboardLayout — full-height flex layout with sidebar + content.
 * Uses inline styles to avoid Tailwind v4 cascade conflicts.
 */
export function DashboardLayout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <MobileNav />
        <main style={{ flex: 1, padding: '1.5rem', maxWidth: '62rem', width: '100%', margin: '0 auto' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

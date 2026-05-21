import { useState } from 'react';
import { useNavigate, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, PlusCircle, LogOut,
  Menu, X, History, Target,
} from 'lucide-react';
import type { Habit, HabitLog } from '../types';
import { today } from '../utils/dateUtils';

const NAV = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', id: 'nav-dashboard' },
  { to: '/dashboard/add', icon: PlusCircle,      label: 'Add Habit',  id: 'nav-add-habit' },
  { to: '/dashboard/history', icon: History,     label: 'History',    id: 'nav-history'   },
  { to: '/dashboard/stats', icon: Target,        label: 'Stats',      id: 'nav-stats'     },
];

/**
 * Sidebar — desktop navigation panel with streak summary and user info.
 */
export function Sidebar() {
  const user = { username: 'DemoUser', email: 'demo@habnag.app' };
  const habits: Habit[] = [];
  const logs: HabitLog[] = [];
  const navigate = useNavigate();
  const location = useLocation();

  const todayKey = today();
  const totalStreak = habits.reduce((sum, h) => sum + h.streak, 0);
  const completedToday = logs.filter(
    (l) => l.date === todayKey && l.status === 'completed',
  ).length;

  const handleLogout = () => {
    navigate('/');
    navigate('/');
  };

  return (
    <aside className="w-56 shrink-0 hidden md:flex flex-col bg-[var(--surface)] border-r border-[var(--border)] min-h-screen">
      {/* Brand */}
      <div className="px-5 py-4 border-b border-[var(--border)]">
        <div className="flex items-center gap-2">
          <span className="text-[var(--red)] text-xl animate-flame">🔥</span>
          <span className="font-black text-lg text-[var(--text)] tracking-tight">HabNag</span>
        </div>
        <p className="text-[10px] text-[var(--text-3)] mt-0.5">accountability, maximized</p>
      </div>

      {/* Quick stats */}
      <div className="px-4 py-3 border-b border-[var(--border)]">
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-[var(--surface-2)] rounded-[var(--r-md)] p-2 text-center">
            <div className="text-lg font-black text-[var(--green)]">{completedToday}</div>
            <div className="text-[9px] text-[var(--text-3)]">done today</div>
          </div>
          <div className="bg-[var(--surface-2)] rounded-[var(--r-md)] p-2 text-center">
            <div className="text-lg font-black text-[var(--amber)]">{totalStreak}🔥</div>
            <div className="text-[9px] text-[var(--text-3)]">total streak</div>
          </div>
        </div>
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-3 py-3 flex flex-col gap-0.5">
        {NAV.map(({ to, icon: Icon, label, id }) => (
          <NavLink
            key={to}
            to={to}
            id={id}
            end={to === '/dashboard'}
            className={({ isActive }) =>
              `sidebar-link ${isActive || location.pathname === to ? 'active' : ''}`
            }
          >
            <Icon size={16} strokeWidth={2} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* User + logout */}
      <div className="px-3 py-3 border-t border-[var(--border)]">
        <div className="flex items-center gap-2 px-2 py-1.5 rounded-[var(--r-md)] bg-[var(--surface-2)] mb-2">
          <div className="w-7 h-7 rounded-full bg-[var(--red-glow)] border border-[rgba(255,68,68,0.3)] text-[var(--red)] flex items-center justify-center text-xs font-bold">
            {user?.username[0]?.toUpperCase() ?? 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-semibold text-[var(--text)] truncate">{user?.username}</div>
            <div className="text-[10px] text-[var(--text-3)] truncate">{user?.email}</div>
          </div>
        </div>
        <button
          id="sidebar-logout"
          onClick={handleLogout}
          className="sidebar-link w-full text-[var(--text-3)] hover:text-[var(--red)]"
        >
          <LogOut size={14} /> Log out
        </button>
      </div>
    </aside>
  );
}

/**
 * MobileNav — top bar with hamburger menu for mobile.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const user = { username: 'DemoUser' };
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <>
      {/* Top bar */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 border-b border-[var(--border)] bg-[var(--surface)] sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <span className="text-[var(--red)] text-lg">🔥</span>
          <span className="font-black text-base text-[var(--text)]">HabNag</span>
        </div>
        <button id="mobile-menu-btn" onClick={() => setOpen(true)} className="p-2 text-[var(--text-2)]">
          <Menu size={20} />
        </button>
      </div>

      {/* Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/60 md:hidden"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="fixed left-0 top-0 bottom-0 z-50 w-64 bg-[var(--surface)] border-r border-[var(--border)] flex flex-col md:hidden"
              initial={{ x: -264 }} animate={{ x: 0 }} exit={{ x: -264 }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
                <span className="font-black text-lg">HabNag 🔥</span>
                <button onClick={() => setOpen(false)} className="p-1 text-[var(--text-3)]">
                  <X size={18} />
                </button>
              </div>
              <nav className="flex-1 px-3 py-3 flex flex-col gap-0.5">
                {NAV.map(({ to, icon: Icon, label }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === '/dashboard'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `sidebar-link ${isActive || location.pathname === to ? 'active' : ''}`
                    }
                  >
                    <Icon size={16} /> {label}
                  </NavLink>
                ))}
              </nav>
              <div className="px-3 py-3 border-t border-[var(--border)]">
                <div className="text-xs text-[var(--text-2)] px-2 mb-2">{user?.username}</div>
                <button
                  onClick={() => { navigate('/'); setOpen(false); }}
                  className="sidebar-link w-full text-[var(--red)]"
                >
                  <LogOut size={14} /> Log out
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

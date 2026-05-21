import { Outlet, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

/**
 * AuthLayout — centered card layout for Login / SignUp.
 * Uses inline styles to avoid Tailwind v4 cascade issues.
 */
export function AuthLayout() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
    }}>
      {/* Brand link */}
      <Link
        to="/"
        style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          marginBottom: '2rem', textDecoration: 'none',
        }}
      >
        <span className="animate-flame" style={{ fontSize: '1.5rem' }}>🔥</span>
        <span style={{ fontWeight: 900, fontSize: '1.25rem', color: 'var(--text)' }}>HabNag</span>
      </Link>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        style={{
          width: '100%',
          maxWidth: '36rem',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--r-2xl)',
          overflow: 'hidden',
          boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
        }}
      >
        <Outlet />
      </motion.div>

      <p style={{ marginTop: '1.5rem', fontSize: '0.75rem', color: 'var(--text-3)' }}>
        No excuses here. Only habits.
      </p>
    </div>
  );
}

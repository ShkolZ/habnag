import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';

import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

const ROAST_SIDE_TEXTS = [
  "Welcome to accountability.",
  "No excuses now.",
  "Your habits are watching.",
  "Your streak starts today.",
];

export default function Login() {
  const navigate = useNavigate();
  const isLoading = false;

  const [email, setEmail]     = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass]  = useState(false);
  const [remember, setRemember]  = useState(false);
  const [error, setError]        = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) { setError('All fields required.'); return; }
    try {
      const res = await fetch("http://localhost:3000/api/v1/login",{
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        throw new Error('Failed to login');
      }
      const data = await res.json();
      localStorage.setItem('token', data.token);
      navigate('/dashboard');
    } catch {
      setError('Something went wrong. Try again.');
    }
  };

  return (
    <div className="flex min-h-[520px]">
      {/* Side panel */}
      <div className="hidden md:flex w-44 flex-col justify-between p-6 bg-[var(--red-glow)] border-r border-[rgba(255,68,68,0.2)]">
        <div>
          <div className="text-3xl mb-3 animate-flame">🔥</div>
          {ROAST_SIDE_TEXTS.map((t, i) => (
            <motion.p
              key={t}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15 }}
              className={`font-bold leading-tight mb-2 ${i === 0 ? 'text-[var(--text)] text-base' : 'text-[var(--text-2)] text-sm'}`}
            >
              {t}
            </motion.p>
          ))}
        </div>
        <p className="text-[10px] text-[var(--text-3)]">HabNag v1.0</p>
      </div>

      {/* Form */}
      <div className="flex-1 p-6 md:p-8 flex flex-col justify-center">
        <div className="mb-7">
          <h1 className="text-2xl font-black text-[var(--text)] mb-1">Welcome back</h1>
          <p className="text-sm text-[var(--text-2)]">
            Log in and see how badly you've been doing.
          </p>
        </div>

        <form id="login-form" onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            id="login-email"
            type="email"
            label="Email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            leftIcon={<Mail size={15} />}
            autoComplete="email"
          />

          <Input
            id="login-password"
            type={showPass ? 'text' : 'password'}
            label="Password"
            placeholder="your secret shame"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            leftIcon={<Lock size={15} />}
            rightIcon={
              <button type="button" onClick={() => setShowPass((v) => !v)} className="text-[var(--text-3)] hover:text-[var(--text)] transition-colors">
                {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            }
            autoComplete="current-password"
          />

          {error && (
            <p className="text-xs text-[var(--red)] bg-[var(--red-glow)] border border-[rgba(255,68,68,0.25)] rounded-[var(--r-sm)] px-3 py-2">
              ⚠ {error}
            </p>
          )}

          {/* Remember + forgot */}
          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 cursor-pointer text-[var(--text-2)]">
              <input
                id="login-remember"
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="accent-[var(--red)]"
              />
              Remember me
            </label>
            <a href="#" id="forgot-password" className="text-[var(--red)] hover:underline">
              Forgot password?
            </a>
          </div>

          <Button
            id="login-submit"
            type="submit"
            fullWidth
            loading={isLoading}
            className="mt-1"
          >
            {isLoading ? 'Logging in…' : 'Log In'}
          </Button>
        </form>

        {/* Demo login shortcut */}
        <button
          id="demo-login"
          type="button"
          onClick={() => {
            setEmail('demo@habnag.app');
            setPassword('password');
          }}
          className="mt-3 text-xs text-[var(--text-3)] hover:text-[var(--text-2)] underline underline-offset-2 text-center transition-colors"
        >
          Use demo credentials
        </button>

        <p className="text-xs text-[var(--text-3)] text-center mt-5">
          No account yet?{' '}
          <Link to="/signup" id="goto-signup" className="text-[var(--red)] hover:underline font-semibold">
            Sign up →
          </Link>
        </p>
      </div>
    </div>
  );
}

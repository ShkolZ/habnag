import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, Eye, EyeOff, CheckCircle2 } from 'lucide-react';

import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

// Password strength calculator
const strength = (pw: string): { score: number; label: string; color: string } => {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const levels = [
    { label: '', color: 'var(--border)' },
    { label: 'Weak', color: 'var(--red)' },
    { label: 'Fair', color: 'var(--amber)' },
    { label: 'Good', color: 'var(--blue)' },
    { label: 'Strong', color: 'var(--green)' },
  ];
  return { score, ...levels[Math.min(score, 4)] };
};

const BENEFITS = [
  'Habit heatmap calendar',
  'Streak tracking + flames',
  'Daily roast messages',
  'Custom habit builder',
  'Progress analytics',
];

export default function SignUp() {
  const navigate = useNavigate();
  const isLoading = false;

  const [email, setEmail]       = useState('');
  const [username, setUsername]  = useState('');
  const [password, setPassword]  = useState('');
  const [confirm, setConfirm]    = useState('');
  const [showPass, setShowPass]  = useState(false);
  const [errors, setErrors]      = useState<Record<string, string>>({});

  const pw = strength(password);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!username.trim()) e.username = 'Username required';
    if (username.length < 3) e.username = 'Minimum 3 characters';
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) e.email = 'Valid email required';
    if (password.length < 6) e.password = 'Minimum 6 characters';
    if (password !== confirm) e.confirm = 'Passwords do not match';
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    try {

      navigate('/dashboard');
    } catch {
      setErrors({ form: 'Something went wrong. Try again.' });
    }
  };

  return (
    <div className="flex min-h-[600px]">
      {/* Side benefits panel */}
      <div className="hidden md:flex w-48 flex-col justify-between p-6 bg-[var(--surface-2)] border-r border-[var(--border)]">
        <div>
          <div className="text-3xl mb-3">💪</div>
          <p className="font-black text-sm mb-1 text-[var(--text)]">What you're signing up for:</p>
          <p className="text-[10px] text-[var(--text-3)] mb-4">No fluff. Just results.</p>
          <ul className="flex flex-col gap-2">
            {BENEFITS.map((b) => (
              <motion.li
                key={b}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-1.5 text-[11px] text-[var(--text-2)]"
              >
                <CheckCircle2 size={11} className="text-[var(--green)] shrink-0" />
                {b}
              </motion.li>
            ))}
          </ul>
        </div>
        <p className="text-[10px] text-[var(--text-3)]">100% free. Forever.</p>
      </div>

      {/* Form */}
      <div className="flex-1 p-6 md:p-8 flex flex-col justify-center">
        <div className="mb-6">
          <h1 className="text-2xl font-black text-[var(--text)] mb-1">Create account</h1>
          <p className="text-sm text-[var(--text-2)]">
            Join the accountability revolution. Or whatever.
          </p>
        </div>

        <form id="signup-form" onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            id="signup-username"
            label="Username"
            placeholder="YourAlterEgo"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            error={errors.username}
            leftIcon={<User size={15} />}
            autoComplete="username"
          />

          <Input
            id="signup-email"
            type="email"
            label="Email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            leftIcon={<Mail size={15} />}
            autoComplete="email"
          />

          <div>
            <Input
              id="signup-password"
              type={showPass ? 'text' : 'password'}
              label="Password"
              placeholder="make it count"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              leftIcon={<Lock size={15} />}
              rightIcon={
                <button type="button" onClick={() => setShowPass((v) => !v)} className="text-[var(--text-3)] hover:text-[var(--text)]">
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              }
              autoComplete="new-password"
            />
            {/* Strength bar */}
            {password.length > 0 && (
              <div className="mt-2 flex items-center gap-2">
                <div className="flex-1 flex gap-1">
                  {[1,2,3,4].map((i) => (
                    <div
                      key={i}
                      className="h-1 flex-1 rounded-full transition-all duration-300"
                      style={{ background: pw.score >= i ? pw.color : 'var(--border)' }}
                    />
                  ))}
                </div>
                {pw.label && (
                  <span className="text-[10px] font-semibold" style={{ color: pw.color }}>
                    {pw.label}
                  </span>
                )}
              </div>
            )}
          </div>

          <Input
            id="signup-confirm"
            type={showPass ? 'text' : 'password'}
            label="Confirm Password"
            placeholder="same as above, hopefully"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            error={errors.confirm}
            leftIcon={<Lock size={15} />}
            autoComplete="new-password"
          />

          {errors.form && (
            <p className="text-xs text-[var(--red)] bg-[var(--red-glow)] border border-[rgba(255,68,68,0.25)] rounded-[var(--r-sm)] px-3 py-2">
              ⚠ {errors.form}
            </p>
          )}

          <Button id="signup-submit" type="submit" fullWidth loading={isLoading} className="mt-1">
            {isLoading ? 'Creating account…' : 'Lock Me In 🔒'}
          </Button>
        </form>

        <p className="text-xs text-[var(--text-3)] text-center mt-5">
          Already have an account?{' '}
          <Link to="/login" id="goto-login" className="text-[var(--red)] hover:underline font-semibold">
            Log in →
          </Link>
        </p>
      </div>
    </div>
  );
}

import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Flame, Zap, Target, TrendingUp } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { MOCK_TESTIMONIALS, MOCK_STATS } from '../data/mockTestimonials';

// ─── Demo habits ──────────────────────────────────────────────
const DEMO_HABITS = [
  { emoji: '💪', name: 'Morning Workout', streak: 14, done: true },
  { emoji: '📚', name: 'Read 20 Pages',   streak: 7,  done: true },
  { emoji: '🧘', name: 'Meditate',        streak: 0,  done: false },
  { emoji: '💻', name: 'Code 1 Hour',     streak: 22, done: true },
];

function DemoRow({ emoji, name, streak, done, delay }: {
  emoji: string; name: string; streak: number; done: boolean; delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.4 }}
      style={{
        display: 'flex', alignItems: 'center', gap: '0.75rem',
        padding: '0.6rem 0.875rem', borderRadius: 'var(--r-md)',
        border: `1px solid ${done ? 'rgba(34,197,94,0.25)' : 'rgba(255,68,68,0.3)'}`,
        background: done ? 'rgba(34,197,94,0.1)' : 'rgba(255,68,68,0.08)',
      }}
    >
      <span style={{ fontSize: '1.2rem' }}>{emoji}</span>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text)' }}>{name}</div>
        <div style={{ fontSize: '0.65rem', color: done ? 'var(--green)' : 'var(--red)', marginTop: 2 }}>
          {done ? `🔥 ${streak} day streak` : '💀 Missed — disappointing.'}
        </div>
      </div>
      <div style={{
        width: 22, height: 22, borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '0.7rem', fontWeight: 700,
        background: done ? 'var(--green)' : 'var(--red)', color: '#fff',
      }}>
        {done ? '✓' : '✗'}
      </div>
    </motion.div>
  );
}

// ─── Feature card ─────────────────────────────────────────────
function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div style={{
      height: '100%', background: 'rgba(22,22,22,0.85)',
      backdropFilter: 'blur(16px)', border: '1px solid var(--border)',
      borderRadius: 'var(--r-lg)', padding: '1.25rem',
      display: 'flex', flexDirection: 'column', gap: '0.875rem',
      transition: 'border-color 0.2s, transform 0.2s',
    }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border-2)';
        (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)';
        (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
      }}
    >
      <div style={{
        width: 40, height: 40, borderRadius: 'var(--r-md)',
        background: 'var(--red-glow)', border: '1px solid rgba(255,68,68,0.25)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--red)', flexShrink: 0,
      }}>
        {icon}
      </div>
      <div>
        <h3 style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text)', marginBottom: '0.4rem' }}>{title}</h3>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-2)', lineHeight: 1.6 }}>{desc}</p>
      </div>
    </div>
  );
}

// ─── Why Fail cards ───────────────────────────────────────────
const FAIL_REASONS = [
  { icon: '🎯', title: 'No accountability', desc: "Without someone watching, humans are lazy. That's just science." },
  { icon: '📊', title: "Can't see progress", desc: "Streaks die in the dark. HabNag lights them up — and roasts you when they die." },
  { icon: '😴', title: 'Comfort zone addiction', desc: 'Your brain hates discomfort. We add social shame as a counterweight.' },
  { icon: '⏰', title: 'No reminders that sting', desc: '"Gentle reminders" don\'t work. Sarcastic ones do. Trust the process.' },
];

// ─── Section wrapper ──────────────────────────────────────────
function Section({ children, bg, bordered }: {
  children: React.ReactNode;
  bg?: string;
  bordered?: boolean;
}) {
  return (
    <section style={{
      background: bg ?? 'transparent',
      borderTop: bordered ? '1px solid var(--border)' : undefined,
      borderBottom: bordered ? '1px solid var(--border)' : undefined,
      padding: '5rem 0',
    }}>
      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1.5rem' }}>
        {children}
      </div>
    </section>
  );
}

// ─── Landing Page ─────────────────────────────────────────────
export default function Landing() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--text)', overflowX: 'hidden' }}>

      {/* ── NAVBAR ─────────────────────────────────────────── */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 40,
        background: 'rgba(14,14,14,0.9)', backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border)',
      }}>
        <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1.5rem', height: '3.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="animate-flame" style={{ fontSize: '1.25rem' }}>🔥</span>
            <span style={{ fontWeight: 900, color: 'var(--text)', letterSpacing: '-0.03em' }}>HabNag</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Button id="nav-login" variant="ghost" size="sm" onClick={() => navigate('/login')}>Login</Button>
            <Button id="nav-signup" size="sm" onClick={() => navigate('/signup')}>Start Free</Button>
          </div>
        </div>
      </header>

      {/* ── HERO ───────────────────────────────────────────── */}
      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '5rem 1.5rem', position: 'relative' }}>
        {/* Red glow blob */}
        <div style={{
          position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
          width: '36rem', height: '24rem', borderRadius: '50%', pointerEvents: 'none',
          background: 'radial-gradient(ellipse, rgba(255,68,68,0.12) 0%, transparent 70%)',
          zIndex: 0,
        }} />

        <div style={{
          position: 'relative', zIndex: 1,
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3.5rem', alignItems: 'center',
        }}>
          {/* Left — text */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.375rem',
                fontSize: '0.72rem', fontWeight: 700, color: 'var(--red)',
                border: '1px solid rgba(255,68,68,0.35)', background: 'rgba(255,68,68,0.1)',
                padding: '0.25rem 0.75rem', borderRadius: '99px',
              }}>
                <Flame size={11} /> Habit tracker with zero tolerance
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.1 }}
              style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)', fontWeight: 900, lineHeight: 1.06, letterSpacing: '-0.03em', margin: 0 }}
            >
              Track your habits.{' '}
              <span className="gradient-text text-glow">Or get roasted</span>{' '}
              trying.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
              style={{ color: 'var(--text-2)', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: '32rem', margin: 0 }}
            >
              HabNag is the habit tracker that skips the positivity nonsense and delivers what you actually need — accountability with attitude.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}
            >
              <Button id="hero-cta-signup" size="lg" onClick={() => navigate('/signup')}>
                Start Suffering <ArrowRight size={18} style={{ marginLeft: 4 }} />
              </Button>
              <Button id="hero-cta-discipline" variant="secondary" size="lg" onClick={() => navigate('/signup')}>
                I Need Discipline
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
              style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}
            >
              <div style={{ display: 'flex' }}>
                {['🧔','👩','🧑','👱‍♀️','🧑‍💻'].map((a, i) => (
                  <div key={i} style={{
                    width: 30, height: 30, borderRadius: '50%',
                    background: 'var(--surface-3)', border: '2px solid var(--bg)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.8rem', marginLeft: i > 0 ? -8 : 0,
                  }}>{a}</div>
                ))}
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-3)', margin: 0 }}>
                <span style={{ color: 'var(--text)', fontWeight: 600 }}>18,000+</span> people being held accountable
              </p>
            </motion.div>
          </div>

          {/* Right — Demo card */}
          <motion.div
            initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, duration: 0.6 }}
            className="animate-float"
            style={{ position: 'relative' }}
          >
            <div style={{
              background: 'rgba(22,22,22,0.9)', backdropFilter: 'blur(20px)',
              border: '1px solid var(--border)', borderRadius: 'var(--r-2xl)',
              padding: '1.25rem', boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.875rem' }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.875rem' }}>Today's Habits</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-3)' }}>3 of 4 complete</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--green)' }}>75%</div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-3)' }}>completion</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {DEMO_HABITS.map((h, i) => (
                  <DemoRow key={h.name} {...h} delay={0.5 + i * 0.1} />
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}
                style={{
                  marginTop: '0.875rem',
                  background: 'rgba(255,68,68,0.07)', border: '1px solid rgba(255,68,68,0.25)',
                  borderRadius: 'var(--r-md)', padding: '0.6rem 0.875rem',
                  display: 'flex', alignItems: 'center', gap: '0.5rem',
                }}
              >
                <span className="animate-flame" style={{ fontSize: '1.1rem' }}>🔥</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--red)', fontWeight: 600 }}>
                  "Your habits called. They miss you."
                </span>
              </motion.div>
            </div>
            {/* Badge */}
            <motion.div
              initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.4, type: 'spring' }}
              style={{
                position: 'absolute', top: -14, right: -14,
                background: 'var(--red)', color: '#fff',
                fontSize: '0.7rem', fontWeight: 900,
                padding: '0.35rem 0.75rem', borderRadius: '99px',
                boxShadow: '0 0 20px rgba(255,68,68,0.4)',
              }}
            >
              🔥 22 day streak
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ── STATS BAR ──────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '2.5rem 1.5rem', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem' }}>
          {[
            { value: `${(MOCK_STATS.totalUsers / 1000).toFixed(0)}k+`, label: 'Accountable users' },
            { value: `${(MOCK_STATS.habitsTracked / 1000).toFixed(0)}k`, label: 'Habits tracked' },
            { value: `${MOCK_STATS.avgStreak}d`, label: 'Average streak' },
            { value: `${MOCK_STATS.topStreak}d`, label: 'Top streak (no life)' },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div className="gradient-text" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 900 }}>{s.value}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-3)', marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── FEATURES ───────────────────────────────────────── */}
      <Section>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--red)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Features</p>
          <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 900, marginBottom: '0.875rem', margin: '0 0 0.875rem' }}>
            Everything you need.<br />Plus shame. Lots of shame.
          </h2>
          <p style={{ color: 'var(--text-2)', maxWidth: '36rem', margin: '0 auto' }}>
            We built the habit tracker we wished existed. One that doesn't let you off the hook.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
          <FeatureCard icon={<Flame size={18} />} title="Streak tracking with fire" desc="Visual streaks, best records, and milestone notifications. Lose one and feel it." />
          <FeatureCard icon={<Zap size={18} />} title="Roast engine built-in" desc="When you miss a habit, HabNag delivers a perfectly timed, personalized roast. No mercy." />
          <FeatureCard icon={<Target size={18} />} title="Habit heatmap calendar" desc="See your entire discipline history at a glance. The red days will haunt you." />
          <FeatureCard icon={<TrendingUp size={18} />} title="Progress analytics" desc="Completion rates, weekly patterns, and trend charts. Know exactly where you're failing." />
          <FeatureCard icon={<CheckCircle2 size={18} />} title="Custom habit builder" desc="Set frequency, difficulty, emojis, and colors. Make it yours. Then actually do it." />
          <FeatureCard icon={<ArrowRight size={18} />} title="Daily roast notifications" desc="Optional push notifications that cut straight to the point. Not gentle. Not kind." />
        </div>
      </Section>

      {/* ── WHY PEOPLE FAIL ────────────────────────────────── */}
      <Section bg="var(--surface)" bordered>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 900, marginBottom: '0.75rem', margin: '0 0 0.75rem' }}>
            Why most people <span className="gradient-text">fail their habits</span>
          </h2>
          <p style={{ color: 'var(--text-2)', margin: 0 }}>(And why HabNag fixes all of it, aggressively)</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
          {FAIL_REASONS.map((r) => (
            <div key={r.title} style={{
              display: 'flex', gap: '1rem', padding: '1.25rem',
              background: 'var(--surface-2)', border: '1px solid var(--border)',
              borderRadius: 'var(--r-lg)',
            }}>
              <span style={{ fontSize: '2rem', flexShrink: 0 }}>{r.icon}</span>
              <div>
                <h3 style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.375rem', margin: '0 0 0.375rem' }}>{r.title}</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-2)', lineHeight: 1.6, margin: 0 }}>{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── TESTIMONIALS ───────────────────────────────────── */}
      <Section>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 900, margin: '0 0 0.75rem' }}>
            People who were roasted<br />into productivity
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
          {MOCK_TESTIMONIALS.map((t) => (
            <div key={t.id} style={{
              background: 'rgba(22,22,22,0.85)', backdropFilter: 'blur(16px)',
              border: '1px solid var(--border)', borderRadius: 'var(--r-lg)', padding: '1.25rem',
              display: 'flex', flexDirection: 'column', gap: '0.875rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%', background: 'var(--surface-3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem',
                  }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{t.name}</div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text-3)' }}>{t.handle}</div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.875rem', fontWeight: 900, color: 'var(--green)' }}>🔥{t.streak}</div>
                  <div style={{ fontSize: '0.6rem', color: 'var(--text-3)' }}>day streak</div>
                </div>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-2)', lineHeight: 1.65, flex: 1, margin: 0 }}>
                "{t.text}"
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── CTA ────────────────────────────────────────────── */}
      <div style={{ borderTop: '1px solid var(--border)', padding: '5rem 1.5rem' }}>
        <div style={{ maxWidth: '38rem', margin: '0 auto', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
          <div className="animate-float" style={{ fontSize: '3.5rem' }}>🔥</div>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900, lineHeight: 1.1, margin: 0 }}>
            Ready to stop making <span className="gradient-text">excuses?</span>
          </h2>
          <p style={{ color: 'var(--text-2)', fontSize: '1.05rem', lineHeight: 1.7, margin: 0 }}>
            Join 18,000+ people who chose accountability over comfort. Your future self will either thank you or blame you. Your call.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Button id="cta-final-signup" size="lg" onClick={() => navigate('/signup')}>
              Start Suffering <ArrowRight size={18} style={{ marginLeft: 4 }} />
            </Button>
            <Button id="cta-final-login" variant="secondary" size="lg" onClick={() => navigate('/login')}>
              Already have an account
            </Button>
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-3)', margin: 0 }}>
            Free forever. No credit card. Just discipline (or consequences).
          </p>
        </div>
      </div>

      {/* ── FOOTER ─────────────────────────────────────────── */}
      <footer style={{ borderTop: '1px solid var(--border)', background: 'var(--surface)', padding: '2rem 1.5rem' }}>
        <div style={{ maxWidth: '72rem', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span>🔥</span>
            <span style={{ fontWeight: 900, fontSize: '0.875rem' }}>HabNag</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>— accountability, maximized</span>
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-3)', margin: 0 }}>© 2025 HabNag. No excuses accepted.</p>
        </div>
      </footer>

      {/* ── Mobile CSS ─────────────────────────────────────── */}
      <style>{`
        @media (max-width: 768px) {
          .landing-hero-grid  { grid-template-columns: 1fr !important; }
          .landing-stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .landing-3-col      { grid-template-columns: 1fr !important; }
          .landing-2-col      { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

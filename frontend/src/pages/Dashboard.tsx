import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Filter, SlidersHorizontal } from 'lucide-react';

import { HabitCard } from '../components/HabitCard';
import { CalendarGrid } from '../components/CalendarGrid';
import { RoastBanner } from '../components/RoastBanner';
import { ProgressRing } from '../components/ProgressRing';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Card';
import { today, friendlyDate } from '../utils/dateUtils';
import { countMissedToday, completionColor, isScheduledOn } from '../utils/streakUtils';
import { HABIT_COLORS, HABIT_EMOJIS, DIFFICULTY_CONFIG, DAY_LABELS } from '../utils/constants';
import type { Habit, Difficulty, Frequency, HabitLog } from '../types';

// ─── Habit Form ───────────────────────────────────────────────
interface HabitFormProps {
  initial?: Partial<Habit>;
  onSave: (data: Omit<Habit, 'id' | 'streak' | 'bestStreak' | 'createdAt'>) => void;
  onCancel: () => void;
}

function HabitForm({ initial, onSave, onCancel }: HabitFormProps) {
  const [name, setName]          = useState(initial?.name ?? '');
  const [emoji, setEmoji]        = useState(initial?.emoji ?? '💪');
  const [color, setColor]        = useState(initial?.color ?? '#ff4444');
  const [difficulty, setDiff]    = useState<Difficulty>(initial?.difficulty ?? 'medium');
  const [frequency, setFreq]     = useState<Frequency>(initial?.frequency ?? 'daily');
  const [days, setDays]          = useState<number[]>(initial?.days ?? [0,1,2,3,4,5,6]);
  const [description, setDesc]   = useState(initial?.description ?? '');
  const [nameErr, setNameErr]    = useState('');

  const toggleDay = (d: number) =>
    setDays((prev) => prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]);

  const handleSave = () => {
    if (!name.trim()) { setNameErr('Habit name is required'); return; }
    onSave({ name: name.trim(), emoji, color, difficulty, frequency, days, description });
  };

  const inputBase = 'w-full h-10 rounded-[var(--r-md)] border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] text-sm px-3 outline-none focus:border-[var(--red)] transition-colors';

  return (
    <div className="flex flex-col gap-5">
      {/* Name */}
      <Input
        id="habit-name"
        label="Habit Name *"
        placeholder="e.g. Morning Workout"
        value={name}
        onChange={(e) => { setName(e.target.value); setNameErr(''); }}
        error={nameErr}
        autoFocus
      />

      {/* Emoji + Color row */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-2)] block mb-2">
            Icon
          </label>
          <div className="grid grid-cols-6 gap-1 max-h-24 overflow-y-auto scrollbar-thin">
            {HABIT_EMOJIS.map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => setEmoji(e)}
                className={`text-xl w-8 h-8 flex items-center justify-center rounded-[var(--r-sm)] transition-all ${
                  emoji === e
                    ? 'bg-[var(--red-glow)] ring-1 ring-[var(--red)]'
                    : 'hover:bg-[var(--surface-3)]'
                }`}
              >
                {e}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-2)] block mb-2">
            Color
          </label>
          <div className="grid grid-cols-5 gap-1.5">
            {HABIT_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={`w-7 h-7 rounded-full transition-transform ${
                  color === c ? 'scale-125 ring-2 ring-offset-1 ring-offset-[var(--surface)] ring-white' : 'hover:scale-110'
                }`}
                style={{ background: c }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Difficulty */}
      <div>
        <label className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-2)] block mb-2">
          Difficulty
        </label>
        <div className="flex gap-2 flex-wrap">
          {(Object.entries(DIFFICULTY_CONFIG) as [Difficulty, { label: string; color: string }][]).map(([key, cfg]) => (
            <button
              key={key}
              type="button"
              onClick={() => setDiff(key)}
              className={`px-3 py-1.5 rounded-[var(--r-sm)] text-xs font-semibold border transition-all ${
                difficulty === key
                  ? 'border-current'
                  : 'border-[var(--border)] text-[var(--text-2)] hover:border-[var(--border-2)]'
              }`}
              style={difficulty === key ? { color: cfg.color, background: `${cfg.color}22` } : {}}
            >
              {cfg.label}
            </button>
          ))}
        </div>
      </div>

      {/* Frequency */}
      <div>
        <label className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-2)] block mb-2">
          Frequency
        </label>
        <div className="flex gap-2 flex-wrap">
          {(['daily','weekdays','weekly','custom'] as Frequency[]).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => {
                setFreq(f);
                if (f === 'daily') setDays([0,1,2,3,4,5,6]);
                if (f === 'weekdays') setDays([1,2,3,4,5]);
                if (f === 'weekly') setDays([1]);
              }}
              className={`px-3 py-1.5 rounded-[var(--r-sm)] text-xs font-semibold border transition-all capitalize ${
                frequency === f
                  ? 'border-[var(--red)] bg-[var(--red-glow)] text-[var(--red)]'
                  : 'border-[var(--border)] text-[var(--text-2)] hover:border-[var(--border-2)]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Day picker for custom */}
        {frequency === 'custom' && (
          <div className="flex gap-1.5 mt-3">
            {DAY_LABELS.map((d, i) => (
              <button
                key={d}
                type="button"
                onClick={() => toggleDay(i)}
                className={`w-8 h-8 rounded-full text-xs font-bold transition-all ${
                  days.includes(i)
                    ? 'text-white'
                    : 'bg-[var(--surface-3)] text-[var(--text-3)] hover:text-[var(--text)]'
                }`}
                style={days.includes(i) ? { background: color } : {}}
              >
                {d[0]}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Description */}
      <div>
        <label className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-2)] block mb-2">
          Description (optional)
        </label>
        <textarea
          className={`${inputBase} h-20 pt-2.5 resize-none`}
          placeholder="Motivation, notes, or context…"
          value={description}
          onChange={(e) => setDesc(e.target.value)}
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-3 justify-end pt-1">
        <Button id="habit-form-cancel" variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button id="habit-form-save" onClick={handleSave}>
          {initial ? 'Update Habit' : 'Add Habit 🔒'}
        </Button>
      </div>
    </div>
  );
}

// ─── Dashboard Page ───────────────────────────────────────────
export default function Dashboard() {
  const user = { username: 'DemoUser' };
  const [habits, setHabits] = useState<Habit[]>([]);
  const [logs, setLogs] = useState<HabitLog[]>([]);

  const addHabit = async (data: Omit<Habit, 'id' | 'streak' | 'bestStreak' | 'createdAt'>) => {
    try {
      const response = await fetch('/api/habits', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // 'Authorization': `Bearer ${token}` // uncomment if using JWT
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to create habit');
      }

      // The backend should return the fully created habit (with DB id, streak=0, etc.)
      
      const newHabit = await response.json();
      
      // 1. "Wait and Append" strategy:
      // We append the newly created habit from the backend to our local state
      setHabits((prev) => [...prev, newHabit]);

    } catch (error) {
      console.error('Error adding habit:', error);
      // Optional: Add toast notification here to alert the user
    }
  };
  const updateHabit = (id: string, data: Partial<Habit>) => {};
  const deleteHabit = (id: string) => {};
  const logHabit = (habitId: string, date: string, status: any) => {};
  const getHabitStatus = (habitId: string, date: string): any => null;

  const [selectedDate, setSelectedDate] = useState(today);
  const [addOpen, setAddOpen]           = useState(false);
  const [editHabit, setEditHabit]       = useState<Habit | null>(null);
  const [search, setSearch]             = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'completed' | 'missed'>('all');

  const todayKey = today();
  const isToday  = selectedDate === todayKey;

  // Completion stats for selected date
  const completedCount = logs.filter(
    (l) => l.date === selectedDate && l.status === 'completed',
  ).length;
  const missedCount = logs.filter(
    (l) => l.date === selectedDate && l.status === 'missed',
  ).length;
  const totalScheduled = habits.filter((h) => isScheduledOn(h, selectedDate)).length;
  const completionPct  = totalScheduled > 0
    ? Math.round((completedCount / totalScheduled) * 100)
    : 0;

  const missedToday = isToday ? countMissedToday(habits, logs, todayKey) : 0;

  // Best streak across all habits
  const topStreak = habits.reduce((max, h) => Math.max(max, h.streak), 0);

  // Filter habits
  const filteredHabits = useMemo(() => {
    let list = habits.filter((h) => isScheduledOn(h, selectedDate));
    if (search) {
      list = list.filter((h) =>
        h.name.toLowerCase().includes(search.toLowerCase()),
      );
    }
    if (filterStatus !== 'all') {
      list = list.filter((h) => {
        const status = getHabitStatus(h.id, selectedDate);
        if (filterStatus === 'pending') return !status || status === 'pending';
        return status === filterStatus;
      });
    }
    return list;
  }, [habits, logs, selectedDate, search, filterStatus, getHabitStatus]);

  const handleAddHabit = (data: Omit<Habit, 'id' | 'streak' | 'bestStreak' | 'createdAt'>) => {
    addHabit(data);
    setAddOpen(false);
  };

  const handleUpdateHabit = (data: Omit<Habit, 'id' | 'streak' | 'bestStreak' | 'createdAt'>) => {
    if (!editHabit) return;
    updateHabit(editHabit.id, data);
    setEditHabit(null);
  };

  const timeGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="flex flex-col gap-6">

      {/* ── Header ─────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl md:text-3xl font-black leading-tight">
            {timeGreeting()}, <span className="gradient-text">{user?.username ?? 'you'}</span> 👋
          </h1>
          <p className="text-sm text-[var(--text-2)] mt-1">
            {isToday ? "Let's see what you're actually going to do today." : `Viewing: ${friendlyDate(selectedDate)}`}
          </p>
        </div>
        <Button
          id="open-add-habit"
          onClick={() => setAddOpen(true)}
          className="gap-2 self-start sm:self-auto"
        >
          <Plus size={16} /> Add Habit
        </Button>
      </motion.div>

      {/* ── Roast Banner ───────────────────────────────── */}
      {isToday && <RoastBanner missedCount={missedToday} />}

      {/* ── Stats row ──────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {/* Progress ring */}
        <div className="col-span-2 lg:col-span-1 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--r-lg)] p-4 flex items-center gap-4">
          <ProgressRing
            pct={completionPct}
            size={80}
            stroke={7}
            color={completionColor(completionPct)}
            label={`${completionPct}%`}
            sublabel="done"
          />
          <div>
            <div className="text-sm font-bold text-[var(--text)]">{friendlyDate(selectedDate)}</div>
            <div className="text-xs text-[var(--text-3)] mt-1">
              {completedCount}/{totalScheduled} habits
            </div>
            {missedCount > 0 && (
              <div className="text-xs text-[var(--red)] mt-1">
                {missedCount} missed 💀
              </div>
            )}
          </div>
        </div>

        {/* Stat cards */}
        {[
          { label: 'Completed', value: completedCount, color: 'var(--green)', icon: '✅' },
          { label: 'Missed',    value: missedCount,    color: 'var(--red)',   icon: '💀' },
          { label: 'Top Streak',value: topStreak,      color: 'var(--amber)', icon: '🔥' },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--r-lg)] p-4 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-[var(--text-3)]">{s.label}</span>
              <span>{s.icon}</span>
            </div>
            <div className="text-3xl font-black" style={{ color: s.color }}>{s.value}</div>
            {s.label === 'Top Streak' && (
              <div className="text-[10px] text-[var(--text-3)] mt-1">days straight</div>
            )}
          </div>
        ))}
      </motion.div>

      {/* ── Main content — Calendar + Habits ───────────── */}
      <div className="grid lg:grid-cols-[1fr_300px] gap-6">

        {/* Habits list */}
        <div className="flex flex-col gap-4">
          {/* Search + filter bar */}
          <div className="flex gap-2 flex-wrap">
            <div className="flex-1 min-w-[160px]">
              <Input
                id="search-habits"
                placeholder="Search habits…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                leftIcon={<Search size={14} />}
              />
            </div>

            <div className="flex gap-1">
              {(['all','pending','completed','missed'] as const).map((f) => (
                <button
                  key={f}
                  id={`filter-${f}`}
                  onClick={() => setFilterStatus(f)}
                  className={`px-2.5 py-1.5 rounded-[var(--r-sm)] text-xs font-semibold capitalize border transition-all ${
                    filterStatus === f
                      ? 'border-[var(--red)] bg-[var(--red-glow)] text-[var(--red)]'
                      : 'border-[var(--border)] text-[var(--text-3)] hover:text-[var(--text)]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Habit cards */}
          <AnimatePresence mode="popLayout">
            {filteredHabits.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-16 text-center border border-dashed border-[var(--border)] rounded-[var(--r-lg)]"
              >
                <div className="text-4xl mb-3">🦥</div>
                <p className="text-[var(--text-2)] font-semibold">
                  {habits.length === 0
                    ? 'No habits yet. How very on-brand.'
                    : 'No habits match your filter.'}
                </p>
                <p className="text-xs text-[var(--text-3)] mt-1">
                  {habits.length === 0
                    ? 'Add one. Maybe you\'ll actually do it.'
                    : 'Try clearing the filter.'}
                </p>
                {habits.length === 0 && (
                  <Button
                    id="empty-add-habit"
                    className="mt-4 mx-auto"
                    size="sm"
                    onClick={() => setAddOpen(true)}
                  >
                    <Plus size={14} /> Add First Habit
                  </Button>
                )}
              </motion.div>
            ) : (
              filteredHabits.map((habit) => {
                const status = getHabitStatus(habit.id, selectedDate) ?? null;
                return (
                  <HabitCard
                    key={habit.id}
                    habit={habit}
                    status={status}
                    onComplete={() => logHabit(habit.id, selectedDate, 'completed')}
                    onMiss={() => logHabit(habit.id, selectedDate, 'missed')}
                    onEdit={() => setEditHabit(habit)}
                    onDelete={() => deleteHabit(habit.id)}
                  />
                );
              })
            )}
          </AnimatePresence>
        </div>

        {/* Calendar sidebar */}
        <div className="flex flex-col gap-4">
          <CalendarGrid
            habits={habits}
            logs={logs}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
          />

          {/* Habit list quick stats */}
          <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--r-lg)] p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-2)] mb-3">
              All Habits
            </h3>
            <div className="flex flex-col gap-2">
              {habits.slice(0, 6).map((h) => (
                <div key={h.id} className="flex items-center gap-2">
                  <span className="text-base">{h.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-[var(--text)] truncate">{h.name}</div>
                    <div className="w-full h-1 bg-[var(--surface-3)] rounded-full mt-1 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.min(100, (h.streak / Math.max(h.bestStreak, 1)) * 100)}%`,
                          background: h.color,
                        }}
                      />
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[var(--text-2)] shrink-0">
                    {h.streak}🔥
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Add Habit Modal ─────────────────────────────── */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="New Habit" size="md">
        <HabitForm
          onSave={handleAddHabit}
          onCancel={() => setAddOpen(false)}
        />
      </Modal>

      {/* ── Edit Habit Modal ────────────────────────────── */}
      <Modal
        open={!!editHabit}
        onClose={() => setEditHabit(null)}
        title="Edit Habit"
        size="md"
      >
        {editHabit && (
          <HabitForm
            initial={editHabit}
            onSave={handleUpdateHabit}
            onCancel={() => setEditHabit(null)}
          />
        )}
      </Modal>
    </div>
  );
}

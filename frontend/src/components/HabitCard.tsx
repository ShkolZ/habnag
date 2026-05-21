import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Pencil, Trash2, ChevronDown } from 'lucide-react';
import type { Habit } from '../types';
import { DIFFICULTY_CONFIG } from '../utils/constants';
import { Badge } from './ui/Card';
import { StreakCounter } from './StreakCounter';

interface HabitCardProps {
  habit: Habit;
  status: 'completed' | 'missed' | 'pending' | null;
  onComplete: () => void;
  onMiss: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

/**
 * HabitCard — main card for each habit in the dashboard.
 * Shows streak, completion state, shake on miss, and glow on complete.
 */
export function HabitCard({
  habit, status, onComplete, onMiss, onEdit, onDelete,
}: HabitCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [shaking, setShaking] = useState(false);

  const diff = DIFFICULTY_CONFIG[habit.difficulty];

  const handleMiss = () => {
    setShaking(true);
    setTimeout(() => setShaking(false), 600);
    onMiss();
  };

  const borderColor =
    status === 'completed' ? 'rgba(34,197,94,0.5)' :
    status === 'missed'    ? 'rgba(255,68,68,0.4)' :
    'var(--border)';

  const glowStyle =
    status === 'completed' ? { boxShadow: '0 0 20px rgba(34,197,94,0.15)' } :
    status === 'missed'    ? { boxShadow: '0 0 20px rgba(255,68,68,0.12)' } :
    {};

  return (
    <motion.div
      layout
      id={`habit-card-${habit.id}`}
      className={`habit-card rounded-[var(--r-lg)] border bg-[var(--surface)] overflow-hidden ${
        status === 'missed' ? 'missed' : status === 'completed' ? 'completed' : ''
      } ${shaking ? 'animate-shake' : ''}`}
      style={{ borderColor, ...glowStyle }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
    >
      {/* Top strip — habit color */}
      <div
        className="h-0.5 w-full"
        style={{ background: `linear-gradient(90deg, ${habit.color}, transparent)` }}
      />

      {/* Main row */}
      <div className="flex items-center gap-4 px-4 py-3.5">
        {/* Emoji */}
        <div
          className="w-11 h-11 rounded-[var(--r-md)] flex items-center justify-center text-xl shrink-0"
          style={{ background: `${habit.color}22` }}
        >
          {habit.emoji}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-[var(--text)] text-sm truncate">
              {habit.name}
            </span>
            <Badge
              color={
                habit.difficulty === 'extreme' ? 'red' :
                habit.difficulty === 'hard'    ? 'amber' :
                habit.difficulty === 'medium'  ? 'blue' : 'green'
              }
              size="sm"
            >
              {diff.label}
            </Badge>
          </div>
          <div className="flex items-center gap-3 mt-0.5">
            <span className="text-xs text-[var(--text-3)]">
              🔥 {habit.streak}d streak
            </span>
            <span className="text-[var(--border-2)]">·</span>
            <span className="text-xs text-[var(--text-3)]">
              Best: {habit.bestStreak}d
            </span>
          </div>
        </div>

        {/* Streak mini */}
        <div className="text-center shrink-0 hidden sm:block">
          <StreakCounter streak={habit.streak} bestStreak={habit.bestStreak} size="sm" />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5 shrink-0">
          {status !== 'completed' && (
            <motion.button
              id={`complete-${habit.id}`}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={onComplete}
              className="w-9 h-9 rounded-[var(--r-md)] bg-[var(--green-glow)] border border-[rgba(34,197,94,0.3)] text-[var(--green)] flex items-center justify-center hover:bg-[rgba(34,197,94,0.25)] transition-colors"
              title="Mark complete"
            >
              <Check size={15} strokeWidth={2.5} />
            </motion.button>
          )}
          {status !== 'missed' && (
            <motion.button
              id={`miss-${habit.id}`}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={handleMiss}
              className="w-9 h-9 rounded-[var(--r-md)] bg-[var(--red-glow)] border border-[rgba(255,68,68,0.3)] text-[var(--red)] flex items-center justify-center hover:bg-[rgba(255,68,68,0.2)] transition-colors"
              title="Mark missed"
            >
              <X size={15} strokeWidth={2.5} />
            </motion.button>
          )}
          <button
            id={`expand-${habit.id}`}
            onClick={() => setExpanded((v) => !v)}
            className="w-9 h-9 rounded-[var(--r-md)] text-[var(--text-3)] hover:text-[var(--text)] hover:bg-[var(--surface-3)] flex items-center justify-center transition-colors"
          >
            <ChevronDown
              size={14}
              className={`transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
      </div>

      {/* Expanded section */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 border-t border-[var(--border)] pt-3">
              {habit.description && (
                <p className="text-xs text-[var(--text-2)] mb-3 leading-relaxed">
                  {habit.description}
                </p>
              )}

              {/* Days */}
              <div className="flex items-center gap-1 mb-3 flex-wrap">
                {['S','M','T','W','T','F','S'].map((d, i) => (
                  <span
                    key={i}
                    className={`w-6 h-6 rounded-full text-[10px] font-semibold flex items-center justify-center ${
                      habit.days.includes(i)
                        ? 'text-white'
                        : 'bg-[var(--surface-3)] text-[var(--text-3)]'
                    }`}
                    style={habit.days.includes(i) ? { background: habit.color } : {}}
                  >
                    {d}
                  </span>
                ))}
              </div>

              {/* Edit / Delete */}
              <div className="flex gap-2">
                <button
                  id={`edit-${habit.id}`}
                  onClick={onEdit}
                  className="flex items-center gap-1.5 text-xs text-[var(--text-2)] hover:text-[var(--text)] px-3 py-1.5 rounded-[var(--r-sm)] bg-[var(--surface-3)] transition-colors"
                >
                  <Pencil size={11} /> Edit
                </button>
                <button
                  id={`delete-${habit.id}`}
                  onClick={onDelete}
                  className="flex items-center gap-1.5 text-xs text-[var(--red)] hover:bg-[var(--red-glow)] px-3 py-1.5 rounded-[var(--r-sm)] transition-colors"
                >
                  <Trash2 size={11} /> Delete
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Status bar */}
      {status === 'completed' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-[var(--green-glow)] border-t border-[rgba(34,197,94,0.2)] px-4 py-1.5 flex items-center gap-2"
        >
          <Check size={11} className="text-[var(--green)]" strokeWidth={3} />
          <span className="text-[10px] font-semibold text-[var(--green)]">
            Completed today — keep the streak alive 🔥
          </span>
        </motion.div>
      )}
      {status === 'missed' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-[var(--red-glow)] border-t border-[rgba(255,68,68,0.2)] px-4 py-1.5 flex items-center gap-2"
        >
          <span className="text-[10px] font-semibold text-[var(--red)]">
            💀 Missed. HabNag remembers everything.
          </span>
        </motion.div>
      )}
    </motion.div>
  );
}

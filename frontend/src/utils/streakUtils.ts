import type { Habit, HabitLog } from '../types';
import { toDateKey } from './dateUtils';

// ============================================================
// Streak Utilities
// ============================================================

/** Calculate current streak for a habit given its logs */
export const calcStreak = (habitId: string, logs: HabitLog[]): number => {
  const habitLogs = logs
    .filter((l) => l.habitId === habitId && l.status !== 'pending')
    .sort((a, b) => b.date.localeCompare(a.date)); // newest first

  let streak = 0;
  let cursor = new Date();
  cursor.setDate(cursor.getDate() - 1); // start from yesterday

  for (const log of habitLogs) {
    const expected = toDateKey(cursor);
    if (log.date === expected) {
      if (log.status === 'completed') {
        streak++;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break; // missed day breaks streak
      }
    } else if (log.date < expected) {
      break; // gap in logs
    }
  }

  return streak;
};

/** Completion rate for all habits on a given date (0–100) */
export const completionRate = (
  habits: Habit[],
  logs: HabitLog[],
  date: string,
): number => {
  if (habits.length === 0) return 0;
  const completed = logs.filter(
    (l) => l.date === date && l.status === 'completed',
  ).length;
  return Math.round((completed / habits.length) * 100);
};

/** Heat level 0–4 for calendar heatmap */
export const heatLevel = (completed: number, total: number): number => {
  if (total === 0) return 0;
  const ratio = completed / total;
  if (ratio === 0) return 0;
  if (ratio < 0.25) return 1;
  if (ratio < 0.5) return 2;
  if (ratio < 0.75) return 3;
  return 4;
};

/** Check if a habit is scheduled for a given date */
export const isScheduledOn = (habit: Habit, dateKey: string): boolean => {
  if (habit.frequency === 'daily') return true;
  const dayIndex = new Date(dateKey + 'T12:00:00').getDay();
  if (habit.frequency === 'weekdays') return dayIndex >= 1 && dayIndex <= 5;
  return habit.days.includes(dayIndex);
};

/** Count missed habits for today */
export const countMissedToday = (
  habits: Habit[],
  logs: HabitLog[],
  date: string,
): number => {
  return habits.filter((h) => {
    if (!isScheduledOn(h, date)) return false;
    const log = logs.find((l) => l.habitId === h.id && l.date === date);
    return log?.status === 'missed';
  }).length;
};

/** Get a colour class based on completion percentage */
export const completionColor = (pct: number): string => {
  if (pct >= 80) return 'var(--green)';
  if (pct >= 50) return 'var(--amber)';
  return 'var(--red)';
};

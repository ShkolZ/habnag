import type { Difficulty } from '../types';

export const HABIT_COLORS = [
  '#ff4444', // Red
  '#ffaa00', // Amber
  '#22c55e', // Green
  '#3b82f6', // Blue
  '#a855f7', // Purple
  '#ec4899', // Pink
  '#14b8a6', // Teal
  '#f97316', // Orange
  '#6366f1', // Indigo
  '#8b5cf6', // Violet
];

export const HABIT_EMOJIS = [
  '💪', '🏃', '🧘', '💧', '🥗', '📚', '✍️', '💻', '🎸', '🎨',
  '🧹', '🛏️', '☀️', '🌙', '💊', '💰', '📉', '📈', '🚀', '🧠'
];

export const DIFFICULTY_CONFIG: Record<Difficulty, { label: string; color: string }> = {
  easy:   { label: 'Easy',   color: '#22c55e' },
  medium: { label: 'Medium', color: '#3b82f6' },
  hard:   { label: 'Hard',   color: '#ffaa00' },
  extreme:{ label: 'Extreme',color: '#ff4444' },
};

export const DAY_LABELS = [
  'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'
];

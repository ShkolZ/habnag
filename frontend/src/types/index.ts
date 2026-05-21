// ============================================================
// HabNag — Shared TypeScript Types
// ============================================================

export type Frequency = 'daily' | 'weekly' | 'weekdays' | 'custom';
export type Difficulty = 'easy' | 'medium' | 'hard' | 'extreme';
export type HabitStatus = 'completed' | 'missed' | 'pending';

export interface Habit {
  id: string;
  name: string;
  emoji: string;
  color: string;          // hex, e.g. "#ff4444"
  frequency: Frequency;
  days: number[];         // 0=Sun … 6=Sat
  difficulty: Difficulty;
  streak: number;
  bestStreak: number;
  createdAt: string;      // ISO date
  description?: string;
}

export interface HabitLog {
  habitId: string;
  date: string;           // "YYYY-MM-DD"
  status: HabitStatus;
}

export interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  joinedAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, username: string, password: string) => Promise<void>;
  logout: () => void;
}

export interface HabitState {
  habits: Habit[];
  logs: HabitLog[];
  addHabit: (habit: Omit<Habit, 'id' | 'streak' | 'bestStreak' | 'createdAt'>) => void;
  updateHabit: (id: string, updates: Partial<Habit>) => void;
  deleteHabit: (id: string) => void;
  logHabit: (habitId: string, date: string, status: HabitStatus) => void;
  getHabitStatus: (habitId: string, date: string) => HabitStatus | null;
  getCompletionRate: (date: string) => number;
}

export interface DayCell {
  date: string;           // "YYYY-MM-DD"
  dayOfMonth: number;
  isToday: boolean;
  isCurrentMonth: boolean;
  completedHabits: number;
  totalHabits: number;
}

export interface Testimonial {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  text: string;
  streak: number;
}

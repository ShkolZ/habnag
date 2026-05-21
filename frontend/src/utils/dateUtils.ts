// ============================================================
// Date Utilities
// ============================================================

/** Returns today's date as "YYYY-MM-DD" */
export const today = (): string => new Date().toISOString().split('T')[0];

/** Formats a date string or Date to "YYYY-MM-DD" */
export const toDateKey = (d: Date | string): string =>
  new Date(d).toISOString().split('T')[0];

/** Returns true if two date strings represent the same day */
export const isSameDay = (a: string, b: string): boolean => a === b;

/** Returns human-friendly label like "Today", "Yesterday", or "Mon Jan 1" */
export const friendlyDate = (dateKey: string): string => {
  const t = today();
  if (dateKey === t) return 'Today';
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  if (dateKey === toDateKey(yesterday)) return 'Yesterday';

  return new Date(dateKey + 'T12:00:00').toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};

/** Returns "YYYY-MM-DD" for a given offset from today (negative = past) */
export const daysAgo = (offset: number): string => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return toDateKey(d);
};

/** Returns an array of date keys for the current week (Sun → Sat) */
export const currentWeekDays = (): string[] => {
  const d = new Date();
  const dayOfWeek = d.getDay();
  const sunday = new Date(d);
  sunday.setDate(d.getDate() - dayOfWeek);

  return Array.from({ length: 7 }, (_, i) => {
    const day = new Date(sunday);
    day.setDate(sunday.getDate() + i);
    return toDateKey(day);
  });
};

/** Returns an array of date keys for a month (fills full 6-week grid) */
export const monthGridDays = (year: number, month: number): string[] => {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startOffset = firstDay.getDay(); // 0=Sun
  const days: string[] = [];

  // Pad start
  for (let i = startOffset - 1; i >= 0; i--) {
    const d = new Date(firstDay);
    d.setDate(firstDay.getDate() - i - 1);
    days.push(toDateKey(d));
  }

  // Month days
  for (let i = 1; i <= lastDay.getDate(); i++) {
    days.push(toDateKey(new Date(year, month, i)));
  }

  // Pad end to fill 42 cells (6 rows × 7 cols)
  while (days.length < 42) {
    const last = new Date(days[days.length - 1] + 'T12:00:00');
    last.setDate(last.getDate() + 1);
    days.push(toDateKey(last));
  }

  return days;
};

/** Short month name */
export const monthName = (month: number): string =>
  ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][month];

/** Day of month from a date key */
export const dayOfMonth = (dateKey: string): number =>
  parseInt(dateKey.split('-')[2], 10);

/** Check if a date falls on a given day index (0=Sun) */
export const isOnDay = (dateKey: string, dayIndex: number): boolean =>
  new Date(dateKey + 'T12:00:00').getDay() === dayIndex;

/** Format time as "h:mm AM/PM" */
export const formatTime = (date: Date): string =>
  date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

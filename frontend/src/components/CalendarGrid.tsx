import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { monthGridDays, monthName, toDateKey, today } from '../utils/dateUtils';
import { heatLevel } from '../utils/streakUtils';
import type { HabitLog, Habit } from '../types';

interface CalendarGridProps {
  habits: Habit[];
  logs: HabitLog[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
}

const DAY_HEADERS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/**
 * CalendarGrid — monthly heatmap-style calendar.
 * Click any day to filter the habit list to that day.
 */
export function CalendarGrid({ habits, logs, selectedDate, onSelectDate }: CalendarGridProps) {
  const todayKey = today();
  const [viewYear, setViewYear] = useState(() => new Date().getFullYear());
  const [viewMonth, setViewMonth] = useState(() => new Date().getMonth());

  const days = monthGridDays(viewYear, viewMonth);
  const currentMonth = `${monthName(viewMonth)} ${viewYear}`;

  const prevMonth = () => {
    if (viewMonth === 0) { setViewYear((y) => y - 1); setViewMonth(11); }
    else setViewMonth((m) => m - 1);
  };

  const nextMonth = () => {
    if (viewMonth === 11) { setViewYear((y) => y + 1); setViewMonth(0); }
    else setViewMonth((m) => m + 1);
  };

  const getHeat = (dateKey: string) => {
    const total = habits.length;
    if (total === 0) return 0;
    const completed = logs.filter(
      (l) => l.date === dateKey && l.status === 'completed',
    ).length;
    const missed = logs.filter(
      (l) => l.date === dateKey && l.status === 'missed',
    ).length;
    if (missed > 0 && completed === 0) return -1; // all missed
    return heatLevel(completed, total);
  };

  const isCurrentMonth = (dateKey: string) =>
    dateKey.startsWith(`${viewYear}-${String(viewMonth + 1).padStart(2, '0')}`);

  return (
    <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--r-lg)] p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-[var(--text)] text-sm">{currentMonth}</h3>
        <div className="flex gap-1">
          <button
            id="cal-prev"
            onClick={prevMonth}
            className="w-7 h-7 rounded-[var(--r-sm)] text-[var(--text-2)] hover:text-[var(--text)] hover:bg-[var(--surface-3)] flex items-center justify-center transition-colors"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            id="cal-next"
            onClick={nextMonth}
            className="w-7 h-7 rounded-[var(--r-sm)] text-[var(--text-2)] hover:text-[var(--text)] hover:bg-[var(--surface-3)] flex items-center justify-center transition-colors"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-1">
        {DAY_HEADERS.map((d) => (
          <div key={d} className="text-center text-[10px] text-[var(--text-3)] font-semibold py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-0.5">
        {days.map((dateKey, idx) => {
          const heat = getHeat(dateKey);
          const inMonth = isCurrentMonth(dateKey);
          const isSelected = dateKey === selectedDate;
          const isToday = dateKey === todayKey;
          const dom = parseInt(dateKey.split('-')[2], 10);

          return (
            <motion.button
              key={dateKey}
              id={`cal-day-${dateKey}`}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelectDate(dateKey)}
              className={[
                'relative aspect-square rounded-[var(--r-sm)] flex items-center justify-center',
                'text-[11px] font-medium transition-all duration-150 cursor-pointer',
                !inMonth ? 'opacity-25' : '',
                isSelected
                  ? 'ring-2 ring-[var(--red)] ring-offset-1 ring-offset-[var(--surface)]'
                  : '',
                heat === -1 ? 'heat-missed' :
                heat === 0  ? 'heat-0'      :
                heat === 1  ? 'heat-1'      :
                heat === 2  ? 'heat-2'      :
                heat === 3  ? 'heat-3'      : 'heat-4',
              ].join(' ')}
              style={{ animationDelay: `${idx * 8}ms` }}
              title={dateKey}
            >
              <span className={isToday ? 'text-[var(--red)] font-black' : 'text-[var(--text)]'}>
                {dom}
              </span>
              {isToday && (
                <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--red)]" />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-2 mt-4 justify-end">
        <span className="text-[10px] text-[var(--text-3)]">Less</span>
        {[0,1,2,3,4].map((h) => (
          <div key={h} className={`w-3 h-3 rounded-sm heat-${h}`} />
        ))}
        <span className="text-[10px] text-[var(--text-3)]">More</span>
        <div className="w-3 h-3 rounded-sm heat-missed" />
        <span className="text-[10px] text-[var(--red)] font-medium">Miss</span>
      </div>
    </div>
  );
}

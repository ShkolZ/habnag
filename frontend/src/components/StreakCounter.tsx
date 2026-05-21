import { motion } from 'framer-motion';
import { STREAK_MILESTONES } from '../data/roastMessages';

interface StreakCounterProps {
  streak: number;
  bestStreak: number;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * StreakCounter — shows current streak with flame animation,
 * best streak, and milestone badges.
 */
export function StreakCounter({ streak, bestStreak, size = 'md' }: StreakCounterProps) {
  const milestone = Object.entries(STREAK_MILESTONES)
    .reverse()
    .find(([days]) => streak >= Number(days));

  const flameSize = size === 'sm' ? 'text-2xl' : size === 'lg' ? 'text-5xl' : 'text-3xl';
  const streakSize = size === 'sm' ? 'text-3xl' : size === 'lg' ? 'text-6xl' : 'text-4xl';

  return (
    <div className="flex flex-col items-center gap-1">
      {/* Flame */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], rotate: [-3, 3, -3] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className={flameSize}
      >
        {streak > 0 ? '🔥' : '💀'}
      </motion.div>

      {/* Number */}
      <motion.span
        key={streak}
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={[
          streakSize,
          'font-black leading-none',
          streak > 0 ? 'animate-streak text-[var(--green)]' : 'text-[var(--text-3)]',
        ].join(' ')}
      >
        {streak}
      </motion.span>

      <span className="text-xs text-[var(--text-3)] font-medium">day streak</span>

      {/* Best */}
      <span className="text-[10px] text-[var(--text-3)] mt-0.5">
        Best: <span className="text-[var(--amber)] font-semibold">{bestStreak}</span>
      </span>

      {/* Milestone badge */}
      {milestone && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1 text-[10px] bg-[var(--green-glow)] text-[var(--green)] border border-[rgba(34,197,94,0.3)] rounded-full px-2 py-0.5 text-center"
        >
          {milestone[1]}
        </motion.div>
      )}
    </div>
  );
}

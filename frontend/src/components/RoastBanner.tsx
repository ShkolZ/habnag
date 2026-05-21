import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { randomFrom, ROAST_MESSAGES, MILD_ROASTS } from '../data/roastMessages';

interface RoastBannerProps {
  missedCount: number;
}

/**
 * RoastBanner — appears at the top of the dashboard when habits are missed.
 * Cycles through roast messages with smooth animations.
 */
export function RoastBanner({ missedCount }: RoastBannerProps) {
  const [message, setMessage] = useState(() =>
    missedCount >= 3
      ? randomFrom(ROAST_MESSAGES)
      : randomFrom(MILD_ROASTS),
  );
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (missedCount === 0) { setVisible(false); return; }
    setVisible(true);
    setMessage(missedCount >= 3 ? randomFrom(ROAST_MESSAGES) : randomFrom(MILD_ROASTS));
  }, [missedCount]);

  // Cycle message every 8s
  useEffect(() => {
    if (missedCount === 0) return;
    const id = setInterval(() => {
      setMessage(
        missedCount >= 3 ? randomFrom(ROAST_MESSAGES) : randomFrom(MILD_ROASTS),
      );
    }, 8000);
    return () => clearInterval(id);
  }, [missedCount]);

  return (
    <AnimatePresence>
      {visible && missedCount > 0 && (
        <motion.div
          key={message}
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          className="glass-red rounded-[var(--r-lg)] px-5 py-3.5 flex items-center gap-4 mb-5"
        >
          <span className="text-2xl animate-flame select-none">🔥</span>
          <div className="flex-1 min-w-0">
            <p className="text-[var(--red)] font-semibold text-sm leading-relaxed">
              {message}
            </p>
            <p className="text-[var(--text-3)] text-xs mt-0.5">
              {missedCount} habit{missedCount > 1 ? 's' : ''} missed today
            </p>
          </div>
          <button
            id="roast-dismiss"
            onClick={() => setVisible(false)}
            className="text-[var(--text-3)] hover:text-[var(--red)] text-lg leading-none transition-colors shrink-0"
          >
            ×
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

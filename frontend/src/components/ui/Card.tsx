import { type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: ReactNode;
  className?: string;
  glass?: boolean;
  hover?: boolean;
  onClick?: () => void;
  id?: string;
}

export function Card({ children, className = '', glass = false, hover = false, onClick, id }: CardProps) {
  const base = [
    'rounded-[var(--r-lg)] border overflow-hidden',
    glass
      ? 'glass'
      : 'bg-[var(--surface)] border-[var(--border)]',
    hover ? 'cursor-pointer' : '',
    className,
  ].join(' ');

  if (hover || onClick) {
    return (
      <motion.div
        id={id}
        className={base}
        onClick={onClick}
        whileHover={{ y: -2, borderColor: 'var(--border-2)' }}
        transition={{ duration: 0.15 }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div id={id} className={base}>
      {children}
    </div>
  );
}

interface BadgeProps {
  children: ReactNode;
  color?: 'red' | 'green' | 'amber' | 'blue' | 'gray';
  size?: 'sm' | 'md';
}

const badgeColors = {
  red:   'bg-[var(--red-glow)] text-[var(--red)] border-[rgba(255,68,68,0.3)]',
  green: 'bg-[var(--green-glow)] text-[var(--green)] border-[rgba(34,197,94,0.3)]',
  amber: 'bg-[rgba(245,158,11,0.15)] text-[var(--amber)] border-[rgba(245,158,11,0.3)]',
  blue:  'bg-[rgba(59,130,246,0.15)] text-[var(--blue)] border-[rgba(59,130,246,0.3)]',
  gray:  'bg-[var(--surface-3)] text-[var(--text-2)] border-[var(--border)]',
};

const badgeSizes = {
  sm: 'text-[10px] px-1.5 py-0.5',
  md: 'text-xs px-2.5 py-1',
};

export function Badge({ children, color = 'gray', size = 'md' }: BadgeProps) {
  return (
    <span className={[
      'inline-flex items-center font-semibold rounded-full border',
      badgeColors[color],
      badgeSizes[size],
    ].join(' ')}>
      {children}
    </span>
  );
}

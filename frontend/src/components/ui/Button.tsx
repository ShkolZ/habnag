import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { motion } from 'framer-motion';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  children: ReactNode;
  fullWidth?: boolean;
}

const variantStyles: Record<Variant, string> = {
  primary:   'bg-[var(--red)] hover:bg-[var(--red-dim)] text-white border-transparent shadow-[0_0_16px_var(--red-glow)]',
  secondary: 'bg-[var(--surface-3)] hover:bg-[var(--border)] text-[var(--text)] border-[var(--border)]',
  ghost:     'bg-transparent hover:bg-[var(--surface-3)] text-[var(--text-2)] border-transparent',
  danger:    'bg-[var(--red-glow)] hover:bg-[rgba(255,68,68,0.25)] text-[var(--red)] border-[rgba(255,68,68,0.35)]',
  success:   'bg-[var(--green-glow)] hover:bg-[rgba(34,197,94,0.25)] text-[var(--green)] border-[rgba(34,197,94,0.35)]',
};

const sizeStyles: Record<Size, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2.5',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', loading = false, fullWidth = false,
     children, className = '', disabled, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
        whileTap={{ scale: disabled || loading ? 1 : 0.97 }}
        disabled={disabled || loading}
        className={[
          'inline-flex items-center justify-center font-semibold rounded-[var(--r-md)]',
          'border transition-all duration-150 cursor-pointer select-none',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          variantStyles[variant],
          sizeStyles[size],
          fullWidth ? 'w-full' : '',
          className,
        ].join(' ')}
        {...(props as object)}
      >
        {loading ? (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10"
              stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        ) : children}
      </motion.button>
    );
  },
);
Button.displayName = 'Button';

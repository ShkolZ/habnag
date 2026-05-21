import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, leftIcon, rightIcon, className = '', id, ...props }, ref) => {
    const inputId = id ?? `input-${Math.random().toString(36).slice(2)}`;

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="text-xs font-semibold uppercase tracking-wider text-[var(--text-2)]"
          >
            {label}
          </label>
        )}

        <div className="relative flex items-center">
          {leftIcon && (
            <span className="absolute left-3 text-[var(--text-3)] pointer-events-none">
              {leftIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            className={[
              'w-full h-11 rounded-[var(--r-md)] border text-[var(--text)]',
              'bg-[var(--surface-2)] placeholder:text-[var(--text-3)]',
              'text-sm transition-all duration-150 outline-none',
              error
                ? 'border-[var(--red)] focus:border-[var(--red)] focus:shadow-[0_0_0_3px_var(--red-glow)]'
                : 'border-[var(--border)] focus:border-[var(--red)] focus:shadow-[0_0_0_3px_var(--red-glow)]',
              leftIcon  ? 'pl-10' : 'pl-4',
              rightIcon ? 'pr-10' : 'pr-4',
              className,
            ].join(' ')}
            {...props}
          />

          {rightIcon && (
            <span className="absolute right-3 text-[var(--text-3)]">
              {rightIcon}
            </span>
          )}
        </div>

        {error && (
          <p className="text-xs text-[var(--red)] flex items-center gap-1">
            <span>⚠</span> {error}
          </p>
        )}
        {hint && !error && (
          <p className="text-xs text-[var(--text-3)]">{hint}</p>
        )}
      </div>
    );
  },
);
Input.displayName = 'Input';

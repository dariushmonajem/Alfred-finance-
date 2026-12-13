import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

type Variant = 'primary' | 'success' | 'outline' | 'ghost';

const VARIANT: Record<Variant, string> = {
  primary: 'bg-primary text-white hover:bg-primary-strong',
  success: 'bg-success text-black hover:brightness-110',
  outline: 'border border-line bg-surface-2 text-ink hover:bg-surface',
  ghost: 'text-muted hover:text-ink',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  fullWidth?: boolean;
  loading?: boolean;
}

export function Button({
  variant = 'primary',
  fullWidth,
  loading,
  disabled,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        // h-12 = 48px: comfortable touch target on phones
        'inline-flex h-12 items-center justify-center gap-2 rounded-2xl px-5 font-medium transition',
        'active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50',
        VARIANT[variant],
        fullWidth && 'w-full',
        className,
      )}
      {...rest}
    >
      {loading ? 'در حال انجام…' : children}
    </button>
  );
}

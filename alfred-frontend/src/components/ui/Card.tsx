import type { HTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

type Tone = 'default' | 'glow' | 'success' | 'danger';

const TONE: Record<Tone, string> = {
  default: 'border-line bg-surface',
  glow: 'border-primary/40 bg-surface shadow-glow',
  success: 'border-success/40 bg-success/10',
  danger: 'border-danger/40 bg-danger/10',
};

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: Tone;
}

export function Card({ tone = 'default', className, ...rest }: CardProps) {
  return <div className={cn('rounded-card border p-4', TONE[tone], className)} {...rest} />;
}

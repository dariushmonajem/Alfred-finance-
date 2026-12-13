import { Bot } from 'lucide-react';
import { cn } from '../../lib/cn';

/** Placeholder for ALFRED's robot artwork: swap the icon for an <img> later. */
export function Avatar({ className }: { className?: string }) {
  return (
    <span
      className={cn('grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-info text-white', className)}
      aria-hidden
    >
      <Bot size="60%" />
    </span>
  );
}

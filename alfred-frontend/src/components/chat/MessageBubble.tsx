import { cn } from '../../lib/cn';
import { Avatar } from './Avatar';
import type { Message } from './types';

export function MessageBubble({ from, text }: Message) {
  const mine = from === 'user';
  // The page is RTL: "start" is the right side (user), "end" is the left side (ALFRED).
  return (
    <li className={cn('flex items-start gap-2', mine ? 'justify-start' : 'flex-row-reverse justify-start')}>
      {!mine && <Avatar />}
      <p
        className={cn(
          'max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-7 whitespace-pre-wrap break-words',
          mine ? 'rounded-ss-md bg-primary-strong text-white' : 'rounded-se-md border border-line bg-surface-2',
        )}
      >
        <span className="sr-only">{mine ? 'شما: ' : 'آلفرد: '}</span>
        {text}
      </p>
    </li>
  );
}

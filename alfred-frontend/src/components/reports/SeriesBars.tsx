import { useState, type PointerEvent } from 'react';
import { Card } from '../ui/Card';
import { cn } from '../../lib/cn';
import { formatDate, formatToman } from '../../lib/format';
import type { Report } from '../../lib/types';

const faNumber = new Intl.NumberFormat('fa-IR', { useGrouping: false });
const formatLabel = (label: number | string) => (typeof label === 'number' ? faNumber.format(label) : label);

export function SeriesBars({ series }: { series: Report['series'] }) {
  const [picked, setPicked] = useState<number | null>(null);
  if (series.length === 0) return null;

  const max = Math.max(...series.map((p) => p.amount), 1);
  const step = Math.ceil(series.length / 6); // at most about six labels, so they don't collide
  const point = picked === null ? null : series[picked];

  // Sliding a finger across the chart picks columns, so thin ones don't need an exact tap
  const pickAt = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const fromRight = (box.right - e.clientX) / box.width; // RTL: index 0 is on the right
    setPicked(Math.min(series.length - 1, Math.max(0, Math.floor(fromRight * series.length))));
  };

  return (
    <Card>
      <h2 className="font-bold">روند هزینه‌ها</h2>
      <p className="mt-1 min-h-10 text-sm text-muted" aria-live="polite">
        {point
          ? `${formatDate(point.from)}${point.from === point.to ? '' : ` تا ${formatDate(point.to)}`}: ${formatToman(point.amount)}`
          : 'برای دیدن مبلغ، روی ستون‌ها بزنید یا انگشت بکشید.'}
      </p>
      {/* the page is RTL, so the oldest column is on the right */}
      <div
        // pan-y: vertical page scrolling still works, horizontal movement is ours
        className="mt-2 flex h-36 touch-pan-y items-stretch gap-px"
        onPointerDown={pickAt}
        onPointerMove={(e) => e.buttons > 0 && pickAt(e)}
      >
        {series.map((p, i) => (
          <button
            key={p.from}
            type="button"
            onClick={() => setPicked(i)}
            aria-pressed={picked === i}
            aria-label={`${formatLabel(p.label)}: ${formatToman(p.amount)}`}
            className="flex min-w-0 flex-1 items-end justify-center"
          >
            <span
              className={cn('w-full max-w-6 rounded-t-md', picked === i ? 'bg-info' : 'bg-primary')}
              // a non-zero amount stays visible even next to a very large one
              style={{ height: p.amount > 0 ? `max(4px, ${(p.amount / max) * 100}%)` : '0' }}
            />
          </button>
        ))}
      </div>
      <div className="mt-1 flex gap-px border-t border-line pt-1 text-[10px] text-muted" aria-hidden>
        {series.map((p, i) => (
          <span key={p.from} className="flex min-w-0 flex-1 justify-center whitespace-nowrap">
            {i % step === 0 ? formatLabel(p.label) : ''}
          </span>
        ))}
      </div>
    </Card>
  );
}

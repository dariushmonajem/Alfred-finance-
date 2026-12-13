import { Card } from '../ui/Card';
import { CATEGORY_COLOR } from '../../lib/categories';
import { formatPercent, formatToman } from '../../lib/format';
import type { Report } from '../../lib/types';

const R = 40; // radius inside a 100x100 drawing

export function CategoryDonut({ report }: { report: Report }) {
  const items = report.categories.filter((c) => c.amount > 0);
  // Slices are sized from the amounts, so rounded percents never leave a gap
  const sum = items.reduce((s, c) => s + c.amount, 0);

  return (
    <Card className="flex flex-col items-center gap-4">
      <div className="relative size-52">
        {/* rotated so the first slice starts at 12 o'clock */}
        <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden>
          <circle cx="50" cy="50" r={R} fill="none" stroke="var(--color-surface-2)" strokeWidth="14" />
          {items.map((c, i) => {
            const before = items.slice(0, i).reduce((s, x) => s + x.amount, 0);
            const length = (c.amount / sum) * 100;
            return (
              <circle
                key={c.key}
                cx="50" cy="50" r={R} fill="none" strokeWidth="14"
                stroke={CATEGORY_COLOR[c.key]}
                pathLength={100}
                strokeDasharray={`${length} ${100 - length}`}
                strokeDashoffset={-(before / sum) * 100}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
          <span className="text-xs text-muted">کل هزینه‌ها</span>
          <span className="text-sm font-bold break-words">{formatToman(report.total)}</span>
        </div>
      </div>

      <ul className="flex w-full flex-col gap-2 text-sm">
        {items.map((c) => (
          <li key={c.key} className="flex items-center gap-2">
            <span className="size-3 shrink-0 rounded-full" style={{ background: CATEGORY_COLOR[c.key] }} aria-hidden />
            <span className="flex-1">{c.label}</span>
            <span className="text-muted">{formatToman(c.amount)}</span>
            <span className="w-12 text-left font-medium">{formatPercent(c.percent)}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

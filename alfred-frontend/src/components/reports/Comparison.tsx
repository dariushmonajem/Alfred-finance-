import { ArrowDown, ArrowUp, Minus } from 'lucide-react';
import { Card } from '../ui/Card';
import { cn } from '../../lib/cn';
import { formatPercent, formatToman } from '../../lib/format';
import type { Period, Report } from '../../lib/types';

const PREVIOUS: Record<Period, string> = { month: 'ماه قبل', quarter: 'سه ماه قبل', year: 'سال قبل' };

export function Comparison({ report }: { report: Report }) {
  const { changePercent, previousTotal, period } = report;

  if (changePercent === null) {
    return <Card><p className="text-sm text-muted">هنوز داده‌ای از {PREVIOUS[period]} برای مقایسه نیست.</p></Card>;
  }

  const up = changePercent > 0;
  const Icon = changePercent === 0 ? Minus : up ? ArrowUp : ArrowDown;

  return (
    <Card className="flex items-center justify-between gap-3">
      <div>
        <p className="text-sm text-muted">در مقایسه با {PREVIOUS[period]}</p>
        <p className="font-bold">{formatToman(previousTotal)}</p>
      </div>
      {/* for expenses, going up is the bad direction */}
      <p className={cn('flex items-center gap-1 text-lg font-bold', changePercent === 0 ? 'text-muted' : up ? 'text-danger' : 'text-success')}>
        <Icon size={20} aria-hidden />
        <span className="sr-only">{changePercent === 0 ? 'بدون تغییر' : up ? 'افزایش' : 'کاهش'}</span>
        {formatPercent(Math.abs(changePercent))}
      </p>
    </Card>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CategoryDonut } from '../components/reports/CategoryDonut';
import { SeriesBars } from '../components/reports/SeriesBars';
import { Comparison } from '../components/reports/Comparison';
import { useReport } from '../components/reports/useReport';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { cn } from '../lib/cn';
import { formatDate } from '../lib/format';
import type { Period } from '../lib/types';

const TABS: { key: Period; label: string }[] = [
  { key: 'month', label: 'ماهانه' },
  { key: 'quarter', label: 'سه‌ماهه' },
  { key: 'year', label: 'سالانه' },
];

export default function Reports() {
  const [period, setPeriod] = useState<Period>('month');
  const { state, reload } = useReport(period);

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-bold">گزارش‌های مالی</h1>

      <div role="group" aria-label="بازهٔ گزارش" className="grid grid-cols-3 gap-2">
        {TABS.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            aria-pressed={period === key}
            onClick={() => setPeriod(key)}
            className={cn(
              'h-11 rounded-full text-sm font-medium transition-colors',
              period === key ? 'bg-primary text-white' : 'bg-surface text-muted',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {state.status === 'loading' && (
        <Card><p role="status" className="animate-pulse text-muted">در حال دریافت گزارش…</p></Card>
      )}

      {state.status === 'error' && (
        <Card tone="danger">
          <p role="alert" className="mb-3">{state.message}</p>
          <Button variant="outline" onClick={reload}>تلاش دوباره</Button>
        </Card>
      )}

      {state.status === 'ready' && (
        <>
          <p className="text-center text-sm text-muted">
            {formatDate(state.report.range.from)} تا {formatDate(state.report.range.to)}
          </p>
          {state.report.total === 0 ? (
            <Card className="text-center">
              <p className="font-medium">در این بازه هزینه‌ای ثبت نشده است.</p>
              <Link to="/chat" className="mt-3 inline-flex h-12 items-center rounded-2xl bg-primary px-5 font-medium text-white">
                ثبت هزینه
              </Link>
            </Card>
          ) : (
            <>
              <CategoryDonut report={state.report} />
              {/* key: the picked column is forgotten when the tab changes */}
              <SeriesBars key={period} series={state.report.series} />
              <Comparison report={state.report} />
            </>
          )}
        </>
      )}
    </div>
  );
}

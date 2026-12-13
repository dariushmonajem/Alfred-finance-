import { Card } from '../ui/Card';
import { CATEGORY_COLOR } from '../../lib/categories';
import { formatDate, formatPercent, formatToman } from '../../lib/format';
import type { Period, Report } from '../../lib/types';

const PERIOD: Record<Period, string> = { month: 'ماهانه', quarter: 'سه‌ماهه', year: 'سالانه' };

export function ReportCard({ report }: { report: Report }) {
  const { total, changePercent } = report;

  return (
    <Card>
      <h2 className="font-bold">گزارش {PERIOD[report.period]}</h2>
      <p className="text-xs text-muted">{formatDate(report.range.from)} تا {formatDate(report.range.to)}</p>

      {total === 0 ? (
        <p className="mt-3 text-sm text-muted">در این بازه هزینه‌ای ثبت نشده است.</p>
      ) : (
        <>
          <p className="mt-3 text-lg font-bold">{formatToman(total)}</p>
          <ul className="mt-2 flex flex-col gap-2 text-sm">
            {report.categories.filter((c) => c.amount > 0).map((c) => (
              <li key={c.key}>
                <div className="flex justify-between gap-2">
                  <span>{c.label}</span>
                  <span className="text-muted">{formatToman(c.amount)} ({formatPercent(c.percent)})</span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-surface-2" aria-hidden>
                  <div className="h-full rounded-full" style={{ width: `${c.percent}%`, background: CATEGORY_COLOR[c.key] }} />
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      {changePercent !== null && (
        // spending more is shown in red, spending less in green
        <p className={`mt-3 text-sm ${changePercent > 0 ? 'text-danger' : 'text-success'}`}>
          {changePercent === 0
            ? 'بدون تغییر نسبت به دورهٔ قبل'
            : `${formatPercent(Math.abs(changePercent))} ${changePercent > 0 ? 'افزایش' : 'کاهش'} نسبت به دورهٔ قبل`}
        </p>
      )}
    </Card>
  );
}

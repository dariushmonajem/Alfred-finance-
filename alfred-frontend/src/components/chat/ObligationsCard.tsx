import { Card } from '../ui/Card';
import { formatDate, formatToman, todayIso } from '../../lib/format';
import type { Obligation } from '../../lib/types';

export function ObligationsCard({ items }: { items: Obligation[] }) {
  const pending = items.filter((o) => o.status === 'pending').sort((a, b) => a.due_date.localeCompare(b.due_date));
  const today = todayIso();

  if (pending.length === 0) {
    return <Card tone="success"><p className="text-sm">بدهی در انتظار پرداختی ندارید.</p></Card>;
  }

  return (
    <Card>
      <h2 className="mb-2 font-bold">در انتظار پرداخت</h2>
      <ul className="flex flex-col gap-3 text-sm">
        {pending.map((o) => {
          const overdue = o.due_date.slice(0, 10) < today;
          return (
            <li key={o.id} className="border-b border-line pb-2 last:border-0 last:pb-0">
              <div className="flex justify-between gap-3">
                <span className="break-words">{o.title}</span>
                <span className="shrink-0 font-medium">{formatToman(o.amount)}</span>
              </div>
              <p className={overdue ? 'text-xs text-danger' : 'text-xs text-muted'}>
                سررسید: {formatDate(o.due_date)}{overdue && ' (گذشته)'}
              </p>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

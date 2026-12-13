import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { api, ApiError } from '../../lib/api';
import { formatDate, formatToman } from '../../lib/format';
import type { CalendarDay, CalendarEvent } from '../../lib/types';

const LOOK = {
  overdue: { tone: 'danger', Icon: AlertCircle, color: 'text-danger', label: 'سررسید گذشته' },
  done: { tone: 'success', Icon: CheckCircle2, color: 'text-success', label: 'انجام‌شده' },
  pending: { tone: 'default', Icon: Clock, color: 'text-warning', label: 'در انتظار پرداخت' },
} as const;

function PayButton({ id, onPaid }: { id: number; onPaid: () => void }) {
  const [step, setStep] = useState<'idle' | 'confirm' | 'paying'>('idle');
  const [error, setError] = useState('');

  const pay = () => {
    setStep('paying');
    setError('');
    api.payObligation(id).then(onPaid, (e) => {
      setError(e instanceof ApiError ? e.message : 'پرداخت ثبت نشد.');
      setStep('idle');
    });
  };

  return (
    <div className="mt-3">
      {error && <p role="alert" className="mb-2 text-sm text-danger">{error}</p>}
      {step === 'idle' ? (
        <Button variant="outline" fullWidth onClick={() => setStep('confirm')}>پرداخت شد</Button>
      ) : (
        // a second tap, so a stray touch never records a payment
        <div className="grid grid-cols-2 gap-2">
          <Button variant="success" loading={step === 'paying'} onClick={pay}>تأیید پرداخت</Button>
          <Button variant="outline" disabled={step === 'paying'} onClick={() => setStep('idle')}>انصراف</Button>
        </div>
      )}
    </div>
  );
}

function EventRow({ event, onPaid }: { event: CalendarEvent; onPaid: () => void }) {
  const { tone, Icon, color, label } = LOOK[event.status];
  const income = event.type === 'transaction' && event.direction === 'income';

  return (
    <li>
      <Card tone={tone}>
        <div className="flex items-center gap-3">
        <Icon className={`shrink-0 ${color}`} aria-hidden />
        <div className="min-w-0 flex-1">
          <p className="break-words font-medium">{event.title}</p>
          <p className="text-xs text-muted">{income ? 'درآمد' : label}</p>
        </div>
        <p className="shrink-0 text-sm font-bold">{formatToman(event.amount)}</p>
        </div>
        {event.type === 'obligation' && event.status !== 'done' && <PayButton id={event.id} onPaid={onPaid} />}
      </Card>
    </li>
  );
}

/** The parent gives this a `key` per date, so it starts fresh when the day changes. */
export function DayEvents({ date, onPaid }: { date: string; onPaid: () => void }) {
  const [attempt, setAttempt] = useState(0);
  const [data, setData] = useState<CalendarDay | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    api.calendarDay(date).then(
      (result) => alive && setData(result),
      (e) => alive && setError(e instanceof ApiError ? e.message : 'رویدادها دریافت نشد.'),
    );
    return () => { alive = false; };
  }, [date, attempt]);

  const retry = () => {
    setError('');
    setAttempt((n) => n + 1);
  };

  return (
    <section aria-live="polite">
      <h2 className="mb-2 font-bold">رویدادهای {formatDate(date)}</h2>
      {error ? (
        <Card tone="danger">
          <p role="alert" className="mb-3">{error}</p>
          <Button variant="outline" onClick={retry}>تلاش دوباره</Button>
        </Card>
      ) : !data ? (
        <p role="status" className="animate-pulse text-sm text-muted">در حال دریافت…</p>
      ) : data.events.length === 0 ? (
        <Card><p className="text-sm text-muted">برای این روز رویدادی ثبت نشده است.</p></Card>
      ) : (
        <ul className="flex flex-col gap-2">
          {data.events.map((event) => <EventRow key={`${event.type}-${event.id}`} event={event} onPaid={onPaid} />)}
        </ul>
      )}
    </section>
  );
}

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Card } from '../ui/Card';
import { cn } from '../../lib/cn';
import { monthGrid } from '../../lib/jalali';
import type { CalendarMonth } from '../../lib/types';

const WEEKDAYS = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'];
const SHORT = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];
const number = new Intl.NumberFormat('fa-IR');
const full = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { weekday: 'long', day: 'numeric', month: 'long' });

interface Props {
  anchor: Date; // any day of the month to show
  today: Date;
  selected: Date;
  onSelect: (date: Date) => void;
  onMonthChange: (anchor: Date) => void;
  marks?: CalendarMonth['days']; // from the server; missing while loading
}

export function MonthGrid({ anchor, today, selected, onSelect, onMonthChange, marks }: Props) {
  const { title, days } = monthGrid(anchor);
  const byDay = new Map(marks?.map((m) => [m.day, m]));

  // one day before the first, or after the last, is always in the neighbouring month
  const move = (direction: 1 | -1) => {
    const inMonth = days.filter((d) => d.inMonth);
    const edge = new Date(inMonth[direction === 1 ? inMonth.length - 1 : 0].date);
    edge.setDate(edge.getDate() + direction);
    onMonthChange(edge);
  };

  return (
    <Card className="px-2">
      {/* RTL: "previous" is on the right and points right */}
      <div className="mb-3 flex items-center justify-between">
        <button type="button" onClick={() => move(-1)} aria-label="ماه قبل" className="grid size-11 place-items-center">
          <ChevronRight size={22} />
        </button>
        <h2 className="text-lg font-bold" aria-live="polite">{title}</h2>
        <button type="button" onClick={() => move(1)} aria-label="ماه بعد" className="grid size-11 place-items-center">
          <ChevronLeft size={22} />
        </button>
      </div>
      <div className="grid grid-cols-7 text-center text-sm text-muted">
        {SHORT.map((name, i) => <abbr key={name} title={WEEKDAYS[i]} className="py-1 no-underline">{name}</abbr>)}
      </div>
      <div className="grid grid-cols-7 justify-items-center gap-y-1">
        {days.map(({ date, day, inMonth }) => {
          const isSelected = date.toDateString() === selected.toDateString();
          const isToday = date.toDateString() === today.toDateString();
          if (!inMonth) {
            return <span key={date.toDateString()} className="grid size-11 place-items-center text-muted/40">{number.format(day)}</span>;
          }
          const mark = byDay.get(day);
          const notes = [
            mark && mark.transactions > 0 && 'تراکنش دارد',
            mark && mark.obligations > 0 && (mark.overdue ? 'سررسید گذشته دارد' : 'سررسید دارد'),
          ].filter(Boolean);
          return (
            <button
              key={date.toDateString()}
              type="button"
              onClick={() => onSelect(date)}
              aria-label={[full.format(date), ...notes].join('، ')}
              aria-pressed={isSelected}
              aria-current={isToday ? 'date' : undefined}
              className={cn(
                'relative grid size-11 place-items-center rounded-full',
                isSelected ? 'bg-primary font-bold text-white' : isToday && 'border border-primary',
              )}
            >
              {number.format(day)}
              <span className="absolute bottom-1 flex gap-0.5" aria-hidden>
                {mark && mark.transactions > 0 && <span className="size-1.5 rounded-full bg-success" />}
                {mark && mark.obligations > 0 && (
                  <span className={cn('size-1.5 rounded-full', mark.overdue ? 'bg-danger' : 'bg-warning')} />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}

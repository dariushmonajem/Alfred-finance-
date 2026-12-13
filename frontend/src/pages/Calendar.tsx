import { useState } from 'react';
import { NewObligation } from '../components/calendar/NewObligation';
import { DayEvents } from '../components/calendar/DayEvents';
import { MonthGrid } from '../components/calendar/MonthGrid';
import { useMonth } from '../components/calendar/useMonth';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { todayIso } from '../lib/format';
import { toJalali } from '../lib/jalali';

export default function Calendar() {
  const [today] = useState(() => new Date());
  const [anchor, setAnchor] = useState(today);
  const [selected, setSelected] = useState(today);
  const [version, setVersion] = useState(0); // bumped after a change, to refetch
  const { year, month } = toJalali(anchor);
  const { loading, data, error, reload } = useMonth(year, month);

  // Changing month selects today if it is there, otherwise the 1st of that month
  const changeMonth = (date: Date) => {
    const next = toJalali(date);
    const now = toJalali(today);
    const first = new Date(date);
    first.setDate(first.getDate() + 1 - next.day);
    setAnchor(date);
    setSelected(next.year === now.year && next.month === now.month ? today : first);
  };

  const refresh = () => {
    setVersion((v) => v + 1);
    reload();
  };

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-bold">تقویم مالی</h1>
      <MonthGrid
        anchor={anchor}
        today={today}
        selected={selected}
        onSelect={setSelected}
        onMonthChange={changeMonth}
        marks={data?.days}
      />
      {loading && <p role="status" className="animate-pulse text-center text-sm text-muted">در حال دریافت…</p>}
      {error && (
        <Card tone="danger">
          <p role="alert" className="mb-3">{error}</p>
          <Button variant="outline" onClick={reload}>تلاش دوباره</Button>
        </Card>
      )}
      <DayEvents key={`${todayIso(selected)}-${version}`} date={todayIso(selected)} onPaid={refresh} />
      <NewObligation
        key={todayIso(selected)}
        initial={selected}
        onCreated={(date) => {
          // jump to the new due date so the result is visible
          setAnchor(date);
          setSelected(date);
          refresh();
        }}
      />
    </div>
  );
}

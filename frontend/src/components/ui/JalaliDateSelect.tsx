import { toJalali, type JalaliDate } from '../../lib/jalali';

const MONTHS = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
const FIELD = 'mt-1 h-11 w-full rounded-xl border border-line bg-surface-2 px-2 text-base text-ink';
const number = new Intl.NumberFormat('fa-IR', { useGrouping: false });

export function JalaliDateSelect({ label, value, onChange }: { label: string; value: JalaliDate; onChange: (v: JalaliDate) => void }) {
  const current = toJalali(new Date()).year;
  const first = Math.min(current - 2, value.year);
  const last = Math.max(current + 6, value.year);

  return (
    <fieldset>
      <legend>{label}</legend>
      <div className="grid grid-cols-3 gap-2">
        <select aria-label="روز" className={FIELD} value={value.day} onChange={(e) => onChange({ ...value, day: Number(e.target.value) })}>
          {Array.from({ length: 31 }, (_, i) => <option key={i} value={i + 1}>{number.format(i + 1)}</option>)}
        </select>
        <select aria-label="ماه" className={FIELD} value={value.month} onChange={(e) => onChange({ ...value, month: Number(e.target.value) })}>
          {MONTHS.map((name, i) => <option key={name} value={i + 1}>{name}</option>)}
        </select>
        <select aria-label="سال" className={FIELD} value={value.year} onChange={(e) => onChange({ ...value, year: Number(e.target.value) })}>
          {Array.from({ length: last - first + 1 }, (_, i) => first + i).map((y) => <option key={y} value={y}>{number.format(y)}</option>)}
        </select>
      </div>
    </fieldset>
  );
}

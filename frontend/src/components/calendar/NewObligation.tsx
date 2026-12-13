import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { JalaliDateSelect } from '../ui/JalaliDateSelect';
import { api, ApiError } from '../../lib/api';
import { parseAmount, todayIso } from '../../lib/format';
import { fromJalali, toJalali } from '../../lib/jalali';
import type { Obligation } from '../../lib/types';

const KINDS: Record<Obligation['kind'], string> = { loan: 'قسط وام', credit: 'خرید اعتباری', bill: 'قبض', other: 'سایر' };
const FIELD = 'mt-1 h-11 w-full rounded-xl border border-line bg-surface-2 px-2 text-base text-ink';

export function NewObligation({ initial, onCreated }: { initial: Date; onCreated: (date: Date) => void }) {
  const start = toJalali(initial);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [kind, setKind] = useState<Obligation['kind']>('loan');
  const [due, setDue] = useState(start);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  if (!open) {
    return (
      <Button fullWidth onClick={() => setOpen(true)}>
        <Plus size={18} aria-hidden /> ثبت قسط جدید
      </Button>
    );
  }

  const submit = () => {
    const value = parseAmount(amount);
    const date = fromJalali(due);
    if (!title.trim()) return setError('عنوان را بنویسید.');
    if (!(value > 0)) return setError('مبلغ را به عدد و بیشتر از صفر وارد کنید.');
    if (!date) return setError('این تاریخ در تقویم وجود ندارد.');
    setSaving(true);
    setError('');
    api.createObligation({ title: title.trim(), amount: value, due_date: todayIso(date), kind }).then(
      () => {
        setOpen(false);
        setSaving(false);
        setTitle('');
        setAmount('');
        onCreated(date);
      },
      (e) => {
        setError(e instanceof ApiError ? e.message : 'قسط ثبت نشد.');
        setSaving(false);
      },
    );
  };

  return (
    <Card>
      <form className="flex flex-col gap-3 text-sm" onSubmit={(e) => { e.preventDefault(); if (!saving) submit(); }}>
        <h2 className="text-base font-bold">قسط جدید</h2>
        <label>عنوان
          <input className={FIELD} value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <label>مبلغ (تومان)
          <input className={FIELD} inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </label>
        <label>نوع
          <select className={FIELD} value={kind} onChange={(e) => setKind(e.target.value as Obligation['kind'])}>
            {Object.entries(KINDS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </label>
        <JalaliDateSelect label="تاریخ سررسید" value={due} onChange={setDue} />
        {error && <p role="alert" className="text-danger">{error}</p>}
        <Button type="submit" fullWidth loading={saving}>ثبت قسط</Button>
        <Button variant="ghost" fullWidth disabled={saving} onClick={() => setOpen(false)}>انصراف</Button>
      </form>
    </Card>
  );
}

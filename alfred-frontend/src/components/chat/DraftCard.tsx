import { useState } from 'react';
import { Check, Pencil, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { JalaliDateSelect } from '../ui/JalaliDateSelect';
import { fromJalali, toJalali } from '../../lib/jalali';
import { CATEGORY_LABEL, type CategoryKey } from '../../lib/categories';
import { formatDate, formatToman, parseAmount, todayIso } from '../../lib/format';
import type { Draft, PaymentMethod } from '../../lib/types';
import type { DraftState } from './types';

const PAYMENT: Record<PaymentMethod, string> = { card: 'کارت بانکی', cash: 'نقدی', credit: 'اعتباری' };
const EXPENSE_CATEGORIES: CategoryKey[] = ['daily', 'services', 'transport', 'other'];
const FIELD = 'h-11 w-full rounded-xl border border-line bg-surface-2 px-3 text-base text-ink';

interface Props {
  state: DraftState;
  onChange: (draft: Draft) => void;
  onSave: () => void;
  onCancel: () => void;
  /** Manual entry: open the form straight away (the draft has no amount yet). */
  manual?: boolean;
}

export function DraftCard({ state, onChange, onSave, onCancel, manual = false }: Props) {
  const { draft, status, error } = state;
  const [editing, setEditing] = useState(manual);
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(draft.category);
  const [payment, setPayment] = useState(draft.payment_method);
  const [note, setNote] = useState(draft.note);
  const [date, setDate] = useState(() => toJalali(new Date(`${draft.date}T12:00:00`)));
  const picked = fromJalali(date);
  const parsed = parseAmount(amount);
  const title = draft.type === 'income' ? 'درآمد' : 'هزینه';

  if (status === 'cancelled') return <p className="text-sm text-muted">پیش‌نویس لغو شد.</p>;

  const startEdit = () => {
    setAmount(String(draft.amount));
    setCategory(draft.category);
    setPayment(draft.payment_method);
    setNote(draft.note);
    setDate(toJalali(new Date(`${draft.date}T12:00:00`)));
    setEditing(true);
  };

  if (editing) {
    return (
      <Card tone="glow">
        <form
          className="flex flex-col gap-3 text-sm"
          onSubmit={(e) => {
            e.preventDefault();
            if (!(parsed > 0) || !picked) return;
            onChange({ ...draft, amount: parsed, category, payment_method: payment, note: note.trim(), date: todayIso(picked) });
            setEditing(false);
          }}
        >
          <label>
            مبلغ (تومان)
            <input className={FIELD} inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </label>
          {!(parsed > 0) && <p role="alert" className="text-danger">مبلغ را به عدد و بیشتر از صفر وارد کنید.</p>}
          <JalaliDateSelect label="تاریخ" value={date} onChange={setDate} />
          {!picked && <p role="alert" className="text-danger">این تاریخ در تقویم وجود ندارد.</p>}
          {draft.type === 'expense' && (
            <label>
              دسته
              <select className={FIELD} value={category} onChange={(e) => setCategory(e.target.value as CategoryKey)}>
                {EXPENSE_CATEGORIES.map((key) => <option key={key} value={key}>{CATEGORY_LABEL[key]}</option>)}
              </select>
            </label>
          )}
          <label>
            روش پرداخت
            <select className={FIELD} value={payment ?? ''} onChange={(e) => setPayment((e.target.value || null) as PaymentMethod | null)}>
              <option value="">نامشخص</option>
              {Object.entries(PAYMENT).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select>
          </label>
          <label>
            توضیح
            <input className={FIELD} value={note} onChange={(e) => setNote(e.target.value)} />
          </label>
          <Button type="submit" fullWidth disabled={!(parsed > 0) || !picked}>اعمال تغییرات</Button>
          <Button variant="ghost" fullWidth onClick={() => (draft.amount > 0 ? setEditing(false) : onCancel())}>
            {draft.amount > 0 ? 'انصراف از ویرایش' : 'انصراف'}
          </Button>
        </form>
      </Card>
    );
  }

  const rows = [
    ['مبلغ', formatToman(draft.amount)],
    ['دسته', CATEGORY_LABEL[draft.category]],
    ['تاریخ', formatDate(draft.date)],
    ['پرداخت', draft.payment_method ? PAYMENT[draft.payment_method] : 'نامشخص'],
    ['توضیح', draft.note || '—'],
  ];

  return (
    <Card tone={status === 'saved' ? 'success' : 'glow'}>
      <h2 className="mb-2 font-bold">{status === 'saved' ? `${title} ثبت شد` : `پیش‌نویس ${title}`}</h2>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-muted">{label}</dt>
            <dd className="break-words">{value}</dd>
          </div>
        ))}
      </dl>
      {error && <p role="alert" className="mt-3 text-sm text-danger">{error}</p>}
      {status !== 'saved' && (
        <div className="mt-4 flex flex-col gap-2">
          <Button fullWidth loading={status === 'saving'} onClick={onSave}>
            <Check size={18} aria-hidden /> بله، ثبت کن
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" disabled={status === 'saving'} onClick={startEdit}>
              <Pencil size={16} aria-hidden /> ویرایش
            </Button>
            <Button variant="outline" disabled={status === 'saving'} onClick={onCancel}>
              <X size={16} aria-hidden /> لغو
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}

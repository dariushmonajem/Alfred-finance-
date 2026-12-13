// Shapes returned by the backend (see backend docs/API.md). Keep in sync with it.
import type { CategoryKey } from './categories';

export type PaymentMethod = 'card' | 'cash' | 'credit';
export type Source = 'text' | 'voice' | 'receipt' | 'manual';

/** A suggestion made by the assistant. It is NOT saved until the user confirms. */
export interface Draft {
  type: 'expense' | 'income';
  amount: number; // toman
  category: CategoryKey;
  note: string;
  payment_method: PaymentMethod | null;
  date: string; // ISO, e.g. 2026-12-12
  source: Source;
}

export interface Transaction extends Draft {
  id: number;
  created_at: string;
}

export interface Obligation {
  id: number;
  title: string;
  amount: number;
  due_date: string;
  kind: 'loan' | 'credit' | 'bill' | 'other';
  status: 'pending' | 'paid';
  paid_at: string | null;
}

export type Period = 'month' | 'quarter' | 'year';

export interface Report {
  period: Period;
  jalali: { year: number; month: number; monthName: string };
  range: { from: string; to: string };
  total: number;
  categories: { key: CategoryKey; label: string; amount: number; percent: number }[];
  series: { label: number | string; from: string; to: string; amount: number }[];
  previousTotal: number;
  changePercent: number | null; // null when there is no previous period to compare with
}

export interface ChatResponse {
  intent: 'expense' | 'income' | 'report' | 'debts' | 'unknown';
  reply: string;
  draft?: Draft;
  report?: Report;
  obligations?: Obligation[];
}

export interface CalendarMonth {
  year: number;
  month: number;
  monthName: string;
  today: string;
  days: { day: number; date: string; transactions: number; obligations: number; overdue: boolean }[];
}

export type CalendarEvent =
  | { type: 'obligation'; id: number; title: string; amount: number; kind: Obligation['kind']; status: 'pending' | 'overdue' | 'done' }
  | { type: 'transaction'; id: number; title: string; amount: number; category: CategoryKey; direction: 'expense' | 'income'; status: 'done' };

export interface CalendarDay {
  date: string;
  jalali: string;
  events: CalendarEvent[];
}

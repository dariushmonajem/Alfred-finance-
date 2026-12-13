// Jalali calendar maths using the phone's built-in Persian calendar (no library needed).
const parts = new Intl.DateTimeFormat('en-US-u-ca-persian', { year: 'numeric', month: 'numeric', day: 'numeric' });
const title = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric', month: 'long' });

export interface JalaliDate { year: number; month: number; day: number }

export function toJalali(date: Date): JalaliDate {
  const p = parts.formatToParts(date);
  const get = (type: string) => Number(p.find((x) => x.type === type)?.value);
  return { year: get('year'), month: get('month'), day: get('day') };
}

// setDate (not milliseconds) stays correct across clock changes
function addDays(date: Date, n: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

export interface GridDay { date: Date; day: number; inMonth: boolean }

/** The month containing `anchor`, as whole weeks starting on Saturday. */
export function monthGrid(anchor: Date): { title: string; days: GridDay[] } {
  const noon = new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate(), 12);
  const { month, day } = toJalali(noon);
  const first = addDays(noon, 1 - day);
  const start = addDays(first, -((first.getDay() + 1) % 7)); // Saturday = column 0

  const days: GridDay[] = [];
  for (let i = 0; ; i++) {
    const date = addDays(start, i);
    const j = toJalali(date);
    // stop at the end of a week once the month is over
    if (i % 7 === 0 && date > first && j.month !== month) break;
    days.push({ date, day: j.day, inMonth: j.month === month });
  }
  return { title: title.format(first), days };
}

/** Jalali -> the phone's Date. Returns null for a day that doesn't exist (e.g. 30 Esfand in most years). */
export function fromJalali({ year, month, day }: JalaliDate): Date | null {
  // Start near the answer (1 Farvardin is around 21 March), then step to the exact day
  const guess = (month <= 6 ? (month - 1) * 31 : 186 + (month - 7) * 30) + day - 1;
  const start = new Date(year + 621, 2, 21, 12);
  for (let shift = -3; shift <= 3; shift++) {
    const date = addDays(start, guess + shift);
    const j = toJalali(date);
    if (j.year === year && j.month === month && j.day === day) return date;
  }
  return null;
}

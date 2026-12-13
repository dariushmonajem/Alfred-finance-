const toman = new Intl.NumberFormat('fa-IR');
const jalali = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric', month: 'long', day: 'numeric' });

export const formatToman = (amount: number) => `${toman.format(amount)} تومان`;

/** '2026-12-12' -> Jalali date. Noon avoids the day shifting with time zones. */
export const formatDate = (iso: string) => jalali.format(new Date(`${iso.slice(0, 10)}T12:00:00`));

/** Turns what the user typed (Persian, Arabic or Latin digits, with separators) into a number. */
export function parseAmount(input: string): number {
  const latin = input
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\s,٬،]/g, '');
  return /^\d+$/.test(latin) ? Number(latin) : NaN;
}

export const formatPercent = (value: number) => `${toman.format(value)}٪`;

/** A date on the phone's own clock, as YYYY-MM-DD (today by default). */
export function todayIso(d: Date = new Date()): string {
  const two = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
}

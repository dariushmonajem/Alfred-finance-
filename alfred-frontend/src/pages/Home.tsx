import { Link } from 'react-router-dom';
import { BarChart3, Camera, CalendarDays, Mic, Plus, Settings } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '../lib/cn';
import { useHealth, type Health } from '../lib/useHealth';

const STATUS: Record<Health, { label: string; dot: string }> = {
  checking: { label: 'در حال اتصال…', dot: 'bg-warning' },
  online: { label: 'آنلاین', dot: 'bg-success' },
  offline: { label: 'سرور در دسترس نیست', dot: 'bg-danger' },
};

interface TileProps {
  title: string;
  hint: string;
  Icon: LucideIcon;
  color: string; // Tailwind background class
  to?: string; // missing = feature arrives in a later step
}

function Tile({ title, hint, Icon, color, to }: TileProps) {
  const body = (
    <>
      <Icon size={28} aria-hidden />
      <span className="font-medium">{title}</span>
      <span className="text-xs opacity-80">{hint}</span>
      {!to && <span className="mt-1 rounded-full bg-black/25 px-2 py-0.5 text-[10px]">به‌زودی</span>}
    </>
  );
  const cls = cn('flex min-h-28 flex-col items-center justify-center gap-1 rounded-card p-3 text-center text-white', color);
  return to ? (
    <Link to={to} className={cn(cls, 'transition active:scale-[0.98]')}>{body}</Link>
  ) : (
    <div className={cn(cls, 'opacity-70')} aria-disabled="true">{body}</div>
  );
}

export default function Home() {
  const health = useHealth();
  const status = STATUS[health];

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">ALFRED</h1>
          <p className="flex items-center gap-2 text-xs text-muted">
            <span className={cn('size-2 rounded-full', status.dot)} aria-hidden />
            {status.label}
          </p>
        </div>
        <Link to="/more" aria-label="تنظیمات" className="grid size-11 place-items-center rounded-full bg-surface text-muted">
          <Settings size={20} />
        </Link>
      </header>

      {/* Placeholder for the robot illustration (final artwork comes later) */}
      <section className="flex flex-col items-center gap-4">
        <div className="grid size-28 place-items-center rounded-full bg-gradient-to-br from-primary to-info text-4xl font-bold shadow-glow">
          A
        </div>
        <p className="rounded-2xl border border-line bg-surface px-4 py-3 text-center">
          سلام! چه کمکی براتون بکنم؟
        </p>
        <Link
          to="/voice"
          aria-label="ضبط صدا"
          className="grid size-20 place-items-center rounded-full border-2 border-primary text-primary shadow-glow"
        >
          <Mic size={32} />
        </Link>
        <p className="text-xs text-muted">برای صحبت بزنید</p>
      </section>

      <section className="grid grid-cols-2 gap-3">
        <Tile title="عکس فاکتور بگیر" hint="استخراج خودکار" Icon={Camera} color="bg-primary" to="/receipt" />
        <Tile title="ثبت سریع" hint="با متن یا صدا" Icon={Plus} color="bg-success/90" to="/chat" />
        <Tile title="مشاهده تقویم" hint="و سررسیدها" Icon={CalendarDays} color="bg-warning/90" to="/calendar" />
        <Tile title="گزارش مالی" hint="و تحلیل هزینه‌ها" Icon={BarChart3} color="bg-info" to="/reports" />
      </section>
    </div>
  );
}

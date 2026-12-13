import { useEffect, useState } from 'react';
import { api, ApiError } from '../../lib/api';
import type { CalendarMonth } from '../../lib/types';

export function useMonth(year: number, month: number) {
  const [attempt, setAttempt] = useState(0);
  const key = `${year}-${month}-${attempt}`;
  const [result, setResult] = useState<{ key: string; data?: CalendarMonth; error?: string } | null>(null);

  useEffect(() => {
    let alive = true; // ignore a slow answer for a month the user already left
    api.calendar(year, month).then(
      (data) => alive && setResult({ key, data }),
      (e) => alive && setResult({ key, error: e instanceof ApiError ? e.message : 'تقویم دریافت نشد.' }),
    );
    return () => { alive = false; };
  }, [year, month, key]);

  const current = result?.key === key ? result : null;
  return {
    loading: !current,
    data: current?.data,
    error: current?.error,
    reload: () => setAttempt((n) => n + 1),
  };
}

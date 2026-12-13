import { useEffect, useState } from 'react';
import { api, ApiError } from '../../lib/api';
import type { Period, Report } from '../../lib/types';

type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; report: Report };

export function useReport(period: Period) {
  const [attempt, setAttempt] = useState(0);
  const key = `${period}-${attempt}`;
  const [result, setResult] = useState<{ key: string; state: State } | null>(null);

  useEffect(() => {
    let alive = true; // ignore a slow answer for a tab the user already left
    api.report(period).then(
      (report) => alive && setResult({ key, state: { status: 'ready', report } }),
      (e) => alive && setResult({
        key,
        state: { status: 'error', message: e instanceof ApiError ? e.message : 'گزارش دریافت نشد.' },
      }),
    );
    return () => { alive = false; };
  }, [period, key]);

  // A result that belongs to another tab counts as "still loading"
  const state: State = result?.key === key ? result.state : { status: 'loading' };
  return { state, reload: () => setAttempt((n) => n + 1) };
}

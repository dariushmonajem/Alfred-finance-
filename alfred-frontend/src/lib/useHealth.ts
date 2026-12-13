import { useEffect, useState } from 'react';
import { api } from './api';

export type Health = 'checking' | 'online' | 'offline';

/** Pings the backend once on mount and every 30 s. */
export function useHealth(): Health {
  const [state, setState] = useState<Health>('checking');
  useEffect(() => {
    let alive = true;
    const ping = () =>
      api.health().then(
        () => alive && setState('online'),
        () => alive && setState('offline'),
      );
    ping();
    const timer = setInterval(ping, 30_000);
    return () => { alive = false; clearInterval(timer); };
  }, []);
  return state;
}

import { useEffect, useRef, useState } from 'react';
import { Square, Volume2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { api, ApiError } from '../../lib/api';

type Status = 'loading' | 'ready' | 'playing' | 'error';

/** Fetches the spoken version of a reply and plays it. */
export function SpeakReply({ text }: { text: string }) {
  const [status, setStatus] = useState<Status>('loading');
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const player = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    let alive = true;
    let url = '';
    api.tts(text.slice(0, 2000)).then(
      (blob) => {
        if (!alive) return;
        url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        audio.onplay = () => setStatus('playing');
        audio.onpause = () => setStatus('ready');
        audio.onended = () => setStatus('ready');
        player.current = audio;
        setStatus('ready');
        // phones may block autoplay; the button stays for a manual tap
        audio.play().catch(() => {});
      },
      (e) => {
        if (!alive) return;
        setError(e instanceof ApiError ? e.message : 'صدای پاسخ دریافت نشد.');
        setStatus('error');
      },
    );
    return () => {
      alive = false;
      player.current?.pause();
      player.current = null;
      if (url) URL.revokeObjectURL(url);
    };
  }, [text, attempt]);

  const toggle = () => {
    const audio = player.current;
    if (!audio) return;
    if (status === 'playing') {
      audio.pause();
      audio.currentTime = 0;
    } else {
      audio.play().catch(() => setError('پخش صدا ممکن نشد.'));
    }
  };

  if (status === 'error') {
    return (
      <div className="flex flex-col items-start gap-2">
        {/* the written reply is still on screen, so this is only a small notice */}
        <p role="alert" className="text-sm text-muted">{error}</p>
        <Button variant="ghost" onClick={() => { setStatus('loading'); setError(''); setAttempt((n) => n + 1); }}>
          تلاش دوباره برای صدا
        </Button>
      </div>
    );
  }

  return (
    <div>
      <Button variant="outline" disabled={status === 'loading'} onClick={toggle}>
        {status === 'playing' ? <Square size={16} aria-hidden /> : <Volume2 size={18} aria-hidden />}
        {status === 'loading' ? 'در حال آماده‌سازی صدا…' : status === 'playing' ? 'توقف' : 'پخش پاسخ'}
      </Button>
      {error && <p role="alert" className="mt-1 text-sm text-danger">{error}</p>}
    </div>
  );
}

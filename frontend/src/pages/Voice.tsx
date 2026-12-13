import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mic, Square, X } from 'lucide-react';
import { useRecorder } from '../components/voice/useRecorder';
import { Waveform } from '../components/voice/Waveform';
import { VoiceResult } from '../components/voice/VoiceResult';
import { Button } from '../components/ui/Button';

const keys = new WeakMap<Blob, number>();
let nextKey = 0;
function audioKey(blob: Blob) {
  if (!keys.has(blob)) keys.set(blob, ++nextKey);
  return keys.get(blob);
}

export default function Voice() {
  const { status, error, audio, stream, start, stop, cancel } = useRecorder();
  const navigate = useNavigate();
  const recording = status === 'recording';
  // recording starts as soon as the screen opens, as in the mockup
  useEffect(() => {
    void start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col items-center gap-6 px-5 py-4">
      <Link to="/" aria-label="بستن" className="grid size-11 place-items-center self-end rounded-full text-muted">
        <X size={24} />
      </Link>

      <h1 className="text-xl font-bold" aria-live="polite">
        {recording ? 'گوش می‌کند…' : status === 'requesting' ? 'در انتظار اجازهٔ میکروفون…' : 'ضبط صدا'}
      </h1>

      {status !== 'done' && <Waveform stream={stream} />}

      {status !== 'done' && (
        <div className="w-full rounded-card border border-line bg-surface p-4 text-center">
          <p className="text-sm text-muted">مثال:</p>
          <p className="mt-1">«امروز ۳۵۰ هزار تومان خرید کردم، با کارت بانکی»</p>
        </div>
      )}

      <button
        type="button"
        onClick={recording ? stop : start}
        disabled={status === 'requesting'}
        aria-label={recording ? 'پایان ضبط' : 'شروع ضبط'}
        className="grid size-28 place-items-center rounded-full border-2 border-primary text-primary shadow-glow disabled:opacity-50"
      >
        {recording ? <Square size={36} fill="currentColor" /> : <Mic size={44} />}
      </button>

      {error && <p role="alert" className="text-center text-danger">{error}</p>}

      {(recording || status === 'requesting') && (
        <Button variant="outline" onClick={() => { cancel(); navigate('/'); }}>
          <X size={18} aria-hidden /> لغو
        </Button>
      )}

      {/* a new recording gets a new key, so the old answer is dropped */}
      {audio && <VoiceResult key={audioKey(audio)} audio={audio} />}
    </div>
  );
}

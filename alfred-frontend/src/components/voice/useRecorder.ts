import { useEffect, useRef, useState } from 'react';

const MAX_MS = 60_000;

export type RecorderStatus = 'idle' | 'requesting' | 'recording' | 'done';

function messageFor(e: unknown): string {
  const name = e instanceof DOMException ? e.name : '';
  if (name === 'NotAllowedError') return 'اجازهٔ میکروفون داده نشد. از تنظیمات سایت در مرورگر آن را فعال کنید.';
  if (name === 'NotFoundError') return 'میکروفونی پیدا نشد.';
  if (name === 'NotReadableError') return 'میکروفون در اختیار برنامهٔ دیگری است.';
  return 'ضبط صدا شروع نشد.';
}

export function useRecorder() {
  const [status, setStatus] = useState<RecorderStatus>('idle');
  const [error, setError] = useState('');
  const [audio, setAudio] = useState<Blob | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null); // for the waveform in step 5-2
  const recorder = useRef<MediaRecorder | null>(null);
  const session = useRef(0); // changes on cancel, so late events are ignored
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  /** Stops and throws the recording away. */
  const cancel = () => {
    session.current++;
    clearTimeout(timer.current);
    const r = recorder.current;
    recorder.current = null;
    if (r) {
      if (r.state !== 'inactive') r.stop();
      r.stream.getTracks().forEach((t) => t.stop()); // turns the mic indicator off
    }
    setStream(null);
    setAudio(null);
    setStatus('idle');
  };

  const start = async () => {
    cancel();
    setError('');
    // browsers only expose the microphone on https or localhost
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setError('ضبط صدا در این مرورگر یا آدرس ممکن نیست. برنامه را با https باز کنید.');
      return;
    }
    const mine = session.current;
    setStatus('requesting');
    let media: MediaStream | undefined;
    try {
      media = await navigator.mediaDevices.getUserMedia({ audio: true });
      // the user left or cancelled while the permission dialog was open
      if (mine !== session.current) return media.getTracks().forEach((t) => t.stop());

      const chunks: Blob[] = [];
      const r = new MediaRecorder(media); // the browser picks webm or mp4
      r.ondataavailable = (e) => e.data.size > 0 && chunks.push(e.data);
      r.onstop = () => {
        r.stream.getTracks().forEach((t) => t.stop());
        if (mine !== session.current) return;
        clearTimeout(timer.current);
        setStream(null);
        setAudio(new Blob(chunks, { type: r.mimeType }));
        setStatus('done');
      };
      r.start();
      recorder.current = r;
      setStream(media);
      setStatus('recording');
      timer.current = setTimeout(() => r.state === 'recording' && r.stop(), MAX_MS);
    } catch (e) {
      media?.getTracks().forEach((t) => t.stop());
      if (mine !== session.current) return;
      setStatus('idle');
      setError(messageFor(e));
    }
  };

  const stop = () => {
    if (recorder.current?.state === 'recording') recorder.current.stop();
  };

  // release the microphone when the page closes
  useEffect(() => () => {
    session.current++;
    clearTimeout(timer.current);
    recorder.current?.stream.getTracks().forEach((t) => t.stop());
  }, []);

  return { status, error, audio, stream, start, stop, cancel };
}

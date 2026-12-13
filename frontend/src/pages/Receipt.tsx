import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, Image as ImageIcon, Upload } from 'lucide-react';
import { DraftCard } from '../components/chat/DraftCard';
import { todayIso } from '../lib/format';
import type { DraftState } from '../components/chat/types';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { api, ApiError } from '../lib/api';
import { cn } from '../lib/cn';

const MAX_BYTES = 10 * 1024 * 1024; // same limit as the backend

const PICK = 'flex h-14 cursor-pointer items-center justify-center gap-2 rounded-2xl font-medium focus-within:ring-2 focus-within:ring-primary';

export default function Receipt() {
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<DraftState | null>(null);
  const [ocrText, setOcrText] = useState('');
  const saving = useRef(false);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    if (!file) return;
    const next = URL.createObjectURL(file);
    setUrl(next);
    return () => URL.revokeObjectURL(next);
  }, [file]);

  const pick = (e: ChangeEvent<HTMLInputElement>) => {
    const chosen = e.target.files?.[0];
    e.target.value = ''; // so picking the same photo again still fires
    if (!chosen) return; // the camera or gallery was closed without choosing
    if (!chosen.type.startsWith('image/')) return setError('فقط فایل تصویری قابل انتخاب است.');
    if (chosen.size > MAX_BYTES) return setError('حجم عکس بیشتر از ۱۰ مگابایت است.');
    setError('');
    setResult(null);
    setManual(false);
    setOcrText('');
    setFile(chosen);
  };

  const enterManually = () => {
    setError('');
    setManual(true);
    setResult({
      draft: { type: 'expense', amount: 0, category: 'daily', date: todayIso(), payment_method: null, note: 'خرید از فاکتور', source: 'manual' },
      status: 'pending',
    });
  };

  const upload = () => {
    if (!file || sending) return;
    setSending(true);
    setError('');
    api.receipt(file).then(
      (res) => {
        setResult({ draft: res.draft, status: 'pending' });
        setOcrText(res.ocrText);
        setSending(false);
      },
      (e) => {
        setSending(false);
        // 422: the photo arrived but no amount was found in it
        if (e instanceof ApiError && e.status === 422) return enterManually();
        setError(e instanceof ApiError ? e.message : 'فاکتور خوانده نشد.');
      },
    );
  };

  const save = () => {
    if (!result || saving.current) return;
    saving.current = true;
    setResult({ ...result, status: 'saving', error: undefined });
    api.saveTransaction(result.draft).then(
      () => {
        saving.current = false;
        setResult({ ...result, status: 'saved', error: undefined });
      },
      (e) => {
        saving.current = false;
        setResult({ ...result, status: 'pending', error: e instanceof ApiError ? e.message : 'ذخیره نشد.' });
      },
    );
  };

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col gap-4 px-5 py-4">
      <header className="flex items-center gap-2">
        <Link to="/" aria-label="بازگشت به خانه" className="grid size-11 place-items-center rounded-full text-muted">
          <ArrowRight size={22} />
        </Link>
        <h1 className="text-xl font-bold">عکس فاکتور</h1>
      </header>

      {file && url ? (
        <img src={url} alt="فاکتور انتخاب‌شده" className="max-h-[55dvh] w-full rounded-card border border-line object-contain" />
      ) : (
        <Card className="py-10 text-center text-sm text-muted">
          از کل فاکتور، صاف و در نور خوب عکس بگیرید تا مبلغ خوانا باشد.
        </Card>
      )}

      {error && <p role="alert" className="text-sm text-danger">{error}</p>}

      {sending && <p role="status" className="animate-pulse text-center text-muted">در حال خواندن فاکتور… ممکن است کمی طول بکشد.</p>}

      {result && (
        <>
          <p role="status" className="text-center font-bold">
            {manual ? 'مبلغ را از روی فاکتور وارد کنید.' : 'اطلاعات استخراج شد! قبل از ثبت بررسی کنید.'}
          </p>
          <DraftCard
            state={result}
            manual={manual}
            onChange={(draft) => setResult({ ...result, draft, error: undefined })}
            onSave={save}
            onCancel={() => setResult({ ...result, status: 'cancelled' })}
          />
          {ocrText && (
            <details className="text-sm text-muted">
              <summary className="cursor-pointer py-2">متن خوانده‌شده از فاکتور</summary>
              <p dir="auto" className="whitespace-pre-wrap break-words">{ocrText}</p>
            </details>
          )}
        </>
      )}

      {/* a way forward when reading fails for another reason (server or OCR off) */}
      {error && file && !result && !sending && (
        <Button variant="ghost" fullWidth onClick={enterManually}>ثبت دستی</Button>
      )}

      {file && !result && (
        <Button fullWidth loading={sending} onClick={upload}>
          <Upload size={18} aria-hidden /> خواندن فاکتور
        </Button>
      )}

      {/* a new photo can't be picked while one is being sent */}
      <fieldset disabled={sending || result?.status === 'saving'} className="flex flex-col gap-4 disabled:opacity-50">
      {/* sr-only (not hidden) keeps the inputs reachable with the keyboard */}
      <label className={cn(PICK, file ? 'border border-line bg-surface-2' : 'bg-primary text-white')}>
        <Camera size={20} aria-hidden /> {file ? 'عکس تازه بگیر' : 'گرفتن عکس با دوربین'}
        <input type="file" accept="image/*" capture="environment" onChange={pick} className="sr-only" />
      </label>
      <label className={cn(PICK, 'border border-line bg-surface-2')}>
        <ImageIcon size={20} aria-hidden /> انتخاب از گالری
        <input type="file" accept="image/*" onChange={pick} className="sr-only" />
      </label>
      </fieldset>
    </div>
  );
}

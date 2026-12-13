import { useEffect, useRef, useState } from 'react';
import { SpeakReply } from './SpeakReply';
import { DraftCard } from '../chat/DraftCard';
import { ObligationsCard } from '../chat/ObligationsCard';
import { ReportCard } from '../chat/ReportCard';
import type { DraftState } from '../chat/types';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { api, ApiError } from '../../lib/api';
import type { ChatResponse } from '../../lib/types';

type Answer = ChatResponse & { transcript: string };

/** Sends one recording and shows the answer. Give it a new `key` for a new recording. */
export function VoiceResult({ audio }: { audio: Blob }) {
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [draft, setDraft] = useState<DraftState | null>(null);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const sent = useRef<{ attempt: number; promise: Promise<Answer> } | null>(null);
  const saving = useRef(false);

  useEffect(() => {
    let alive = true;
    // one upload per attempt, even when React runs effects twice in development
    if (sent.current?.attempt !== attempt) sent.current = { attempt, promise: api.voice(audio) };
    sent.current.promise.then(
      (res) => {
        if (!alive) return;
        setAnswer(res);
        setDraft(res.draft ? { draft: { ...res.draft, source: 'voice' }, status: 'pending' } : null);
      },
      (e) => alive && setError(e instanceof ApiError ? e.message : 'صدا پردازش نشد.'),
    );
    return () => { alive = false; };
  }, [audio, attempt]);

  const save = () => {
    if (!draft || saving.current) return;
    saving.current = true;
    setDraft({ ...draft, status: 'saving', error: undefined });
    api.saveTransaction(draft.draft).then(
      () => setDraft({ ...draft, status: 'saved', error: undefined }),
      (e) => {
        saving.current = false;
        setDraft({ ...draft, status: 'pending', error: e instanceof ApiError ? e.message : 'ذخیره نشد.' });
      },
    );
  };

  if (error) {
    return (
      <Card tone="danger" className="w-full">
        <p role="alert" className="mb-3">{error}</p>
        <Button variant="outline" onClick={() => { setError(''); setAttempt((n) => n + 1); }}>ارسال دوباره</Button>
      </Card>
    );
  }
  if (!answer) return <p role="status" className="animate-pulse text-muted">در حال پردازش صدا…</p>;

  return (
    <div className="flex w-full flex-col gap-3" aria-live="polite">
      {answer.transcript && <p className="text-sm text-muted">شنیدم: «{answer.transcript}»</p>}
      <Card><p className="whitespace-pre-wrap">{answer.reply}</p></Card>
      <SpeakReply text={answer.reply} />
      {answer.report && <ReportCard report={answer.report} />}
      {answer.obligations && <ObligationsCard items={answer.obligations} />}
      {draft && (
        <DraftCard
          state={draft}
          onChange={(next) => setDraft({ ...draft, draft: next, error: undefined })}
          onSave={save}
          onCancel={() => setDraft({ ...draft, status: 'cancelled' })}
        />
      )}
    </div>
  );
}

import { useRef, useState } from 'react';
import { api, ApiError } from '../../lib/api';
import type { Draft } from '../../lib/types';
import type { DraftState, Message } from './types';

const GREETING: Message = { id: 0, from: 'alfred', text: 'سلام! چه کمکی براتون بکنم؟' };

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [sending, setSending] = useState(false);
  const nextId = useRef(1);
  const busy = useRef(false); // blocks a double send before React re-renders

  const saving = useRef(new Set<number>()); // message ids being saved

  const add = (message: Omit<Message, 'id'>) => {
    const id = nextId.current++;
    setMessages((list) => [...list, { ...message, id }]);
  };

  const request = (text: string) => {
    busy.current = true;
    setSending(true);
    api
      .chat(text)
      .then(
        (res) => add({
          from: 'alfred',
          text: res.reply,
          draft: res.draft && { draft: res.draft, status: 'pending' },
          report: res.report,
          obligations: res.obligations,
        }),
        (e) => add({
          from: 'alfred',
          text: e instanceof ApiError ? e.message : 'مشکلی پیش آمد. دوباره تلاش کنید.',
          retryText: text,
        }),
      )
      .finally(() => {
        busy.current = false;
        setSending(false);
      });
  };

  /** Returns false when the message was not accepted, so the input keeps its text. */
  const send = (raw: string): boolean => {
    const text = raw.trim();
    if (!text || busy.current) return false;
    add({ from: 'user', text });
    request(text);
    return true;
  };

  /** Sends a failed message again, without repeating the user's bubble. */
  const retry = (errorId: number, text: string) => {
    if (busy.current) return;
    setMessages((list) => list.filter((m) => m.id !== errorId));
    request(text);
  };

  const patchDraft = (id: number, patch: Partial<DraftState>) =>
    setMessages((list) =>
      list.map((m) => (m.id === id && m.draft ? { ...m, draft: { ...m.draft, ...patch } } : m)),
    );

  const saveDraft = (id: number, draft: Draft) => {
    if (saving.current.has(id)) return; // never save the same draft twice
    saving.current.add(id);
    patchDraft(id, { status: 'saving', error: undefined });
    api
      .saveTransaction(draft)
      .then(
        () => patchDraft(id, { status: 'saved' }),
        (e) => patchDraft(id, {
          status: 'pending',
          error: e instanceof ApiError ? e.message : 'ذخیره نشد. دوباره تلاش کنید.',
        }),
      )
      .finally(() => saving.current.delete(id));
  };

  return { messages, sending, send, retry, patchDraft, saveDraft };
}

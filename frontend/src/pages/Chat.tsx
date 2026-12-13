import { Fragment, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Avatar } from '../components/chat/Avatar';
import { DraftCard } from '../components/chat/DraftCard';
import { ObligationsCard } from '../components/chat/ObligationsCard';
import { ReportCard } from '../components/chat/ReportCard';
import { Button } from '../components/ui/Button';
import { Composer } from '../components/chat/Composer';
import { MessageBubble } from '../components/chat/MessageBubble';
import { useChat } from '../components/chat/useChat';
import { cn } from '../lib/cn';
import { useHealth } from '../lib/useHealth';

const STATUS = {
  checking: { label: 'در حال اتصال…', color: 'text-warning' },
  online: { label: 'آنلاین', color: 'text-success' },
  offline: { label: 'سرور در دسترس نیست', color: 'text-danger' },
};

export default function Chat() {
  const status = STATUS[useHealth()];
  const { messages, sending, send, retry, patchDraft, saveDraft } = useChat();
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottom.current?.scrollIntoView({ block: 'end' });
  }, [messages.length, sending]); // not on card updates, so editing doesn't jump

  return (
    // h-dvh follows the visible height of mobile browsers; only the message list scrolls
    <div className="mx-auto flex h-dvh max-w-md flex-col">
      <header className="flex items-center justify-between border-b border-line px-4 py-3">
        <Link to="/" aria-label="بازگشت به خانه" className="grid size-11 place-items-center rounded-full text-muted">
          <ArrowRight size={22} />
        </Link>
        <div className="flex flex-row-reverse items-center gap-3">
          <Avatar className="size-11" />
          <div className="text-left">
            <h1 className="font-bold">ALFRED</h1>
            <p className={cn('text-xs', status.color)}>{status.label}</p>
          </div>
        </div>
      </header>

      <main className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        <ul className="flex flex-col gap-4" aria-live="polite">
          {messages.map((m) => (
            <Fragment key={m.id}>
              <MessageBubble id={m.id} from={m.from} text={m.text} />
              {m.report && <li><ReportCard report={m.report} /></li>}
              {m.obligations && <li><ObligationsCard items={m.obligations} /></li>}
              {m.retryText && (
                <li className="flex justify-end">
                  <Button variant="outline" disabled={sending} onClick={() => retry(m.id, m.retryText!)}>
                    تلاش دوباره
                  </Button>
                </li>
              )}
              {m.draft && (
                <li>
                  <DraftCard
                    state={m.draft}
                    onChange={(draft) => patchDraft(m.id, { draft, error: undefined })}
                    onSave={() => saveDraft(m.id, m.draft!.draft)}
                    onCancel={() => patchDraft(m.id, { status: 'cancelled' })}
                  />
                </li>
              )}
            </Fragment>
          ))}
        </ul>
        {sending && (
          <p role="status" className="mt-4 animate-pulse text-left text-sm text-muted">
            آلفرد در حال نوشتن…
          </p>
        )}
        <div ref={bottom} />
      </main>

      <Composer sending={sending} onSend={send} />
    </div>
  );
}

import { useState } from 'react';
import { Mic, SendHorizontal } from 'lucide-react';

interface ComposerProps {
  sending: boolean;
  onSend: (text: string) => boolean;
}

export function Composer({ sending, onSend }: ComposerProps) {
  const [text, setText] = useState('');

  return (
    <div className="px-4 pt-2" style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (onSend(text)) setText('');
        }}
        className="flex items-center gap-1 rounded-full border border-primary/60 bg-surface p-1.5 shadow-glow focus-within:border-primary">
        <button
          type="submit"
          disabled={sending || !text.trim()}
          // keeps the phone keyboard open when the button is tapped
          onPointerDown={(e) => e.preventDefault()}
          aria-label="ارسال"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-white disabled:opacity-40"
        >
          {/* mirrored so the arrow points left, the sending direction in RTL */}
          <SendHorizontal size={20} className="-scale-x-100" />
        </button>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label="پیام شما"
          placeholder="سؤال بپرسید…"
          enterKeyHint="send"
          // 16px text stops iOS from zooming in when the field gets focus
          className="min-w-0 flex-1 bg-transparent px-2 text-base outline-none placeholder:text-muted"
        />
        {/* Voice arrives in stage 5 */}
        <button
          type="button"
          disabled
          aria-label="ضبط صدا (به‌زودی)"
          className="grid size-11 shrink-0 place-items-center rounded-full text-muted disabled:opacity-60"
        >
          <Mic size={22} />
        </button>
      </form>
    </div>
  );
}

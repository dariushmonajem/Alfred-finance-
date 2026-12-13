import type { Draft, Obligation, Report } from '../../lib/types';

export interface DraftState {
  draft: Draft;
  status: 'pending' | 'saving' | 'saved' | 'cancelled';
  error?: string;
}

export interface Message {
  id: number;
  from: 'user' | 'alfred';
  text: string;
  draft?: DraftState;
  report?: Report;
  obligations?: Obligation[];
  /** Set on an error message: the text to send again. */
  retryText?: string;
}

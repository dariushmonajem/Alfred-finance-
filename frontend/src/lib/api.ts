import type {
  CalendarDay, CalendarMonth, ChatResponse, Draft, Obligation, Period, Report, Transaction,
} from './types';

const BASE = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '');
const KEY = import.meta.env.VITE_API_KEY ?? '';
const TIMEOUT_MS = 30_000;

/** An error whose `message` is safe to show to the user (Persian). */
export class ApiError extends Error {
  readonly status: number; // 0 = the server could not be reached at all
  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

function messageFor(status: number, serverMessage?: string): string {
  switch (status) {
    case 400: return 'اطلاعات واردشده درست نیست.';
    case 401: return 'کلید دسترسی نادرست است.';
    case 404: return 'مورد پیدا نشد.';
    case 409: return 'این کار قبلاً انجام شده است.';
    case 413: return 'حجم فایل یا متن زیاد است.';
    case 422: return serverMessage || 'اطلاعات قابل تشخیص نبود.';
    case 503: return 'این بخش هنوز روی سرور فعال نشده است.';
    case 502: return 'سرویس موقتاً در دسترس نیست. کمی بعد دوباره تلاش کنید.';
    default: return 'مشکلی پیش آمد. دوباره تلاش کنید.';
  }
}

async function request<T>(
  method: string,
  path: string,
  body?: unknown,
  { timeout = TIMEOUT_MS, as = 'json' }: { timeout?: number; as?: 'json' | 'blob' } = {},
): Promise<T> {
  const headers: Record<string, string> = {};
  // for FormData the browser sets the content-type (with its boundary) itself
  const form = body instanceof FormData;
  if (body !== undefined && !form) headers['content-type'] = 'application/json';
  if (KEY) headers['x-api-key'] = KEY;

  let res: Response;
  try {
    res = await fetch(BASE + path, {
      method,
      headers,
      body: form ? body : body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(timeout),
    });
  } catch (e) {
    const timedOut = e instanceof DOMException && e.name === 'TimeoutError';
    throw new ApiError(0, timedOut ? 'پاسخی از سرور نیامد. دوباره تلاش کنید.' : 'اتصال به سرور برقرار نشد.');
  }

  if (res.status === 204) return undefined as T;

  if (res.ok && as === 'blob') {
    try {
      return (await res.blob()) as T;
    } catch {
      throw new ApiError(0, 'دریافت فایل ناتمام ماند. دوباره تلاش کنید.');
    }
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(res.status, messageFor(res.status, data?.error));
  return data as T;
}

const query = (params: Record<string, string | number | undefined>) => {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v !== undefined) q.set(k, String(v));
  const s = q.toString();
  return s ? `?${s}` : '';
};

export const api = {
  health: () => request<{ ok: boolean }>('GET', '/health'),

  chat: (text: string) => request<ChatResponse>('POST', '/api/chat', { text }),
  voice: (audio: Blob) => {
    const form = new FormData();
    form.append('audio', audio, audio.type.includes('mp4') ? 'voice.mp4' : 'voice.webm');
    return // speech recognition on the server may take up to two minutes
    return request<ChatResponse & { transcript: string }>('POST', '/api/voice', form, { timeout: 130_000 });
  },
  tts: (text: string) =>
    request<Blob>('POST', '/api/tts', { text, lang: 'fa' }, { timeout: 70_000, as: 'blob' }),
  receipt: (image: File) => {
    const form = new FormData();
    form.append('image', image, image.name);
    // reading the text from a photo can be slow
    return request<{ draft: Draft; ocrText: string; reply: string }>('POST', '/api/receipts', form, { timeout: 130_000 });
  },
  /** Saves a draft after the user confirmed it. */
  saveTransaction: (draft: Draft) => request<Transaction>('POST', '/api/transactions', draft),

  report: (period: Period = 'month', year?: number, month?: number) =>
    request<Report>('GET', `/api/reports${query({ period, year, month })}`),

  calendar: (year?: number, month?: number) =>
    request<CalendarMonth>('GET', `/api/calendar${query({ year, month })}`),
  calendarDay: (date?: string) => request<CalendarDay>('GET', `/api/calendar/day${query({ date })}`),

  obligations: (status?: 'pending' | 'paid') =>
    request<Obligation[]>('GET', `/api/obligations${query({ status })}`),
  createObligation: (data: Pick<Obligation, 'title' | 'amount' | 'due_date' | 'kind'>) =>
    request<Obligation>('POST', '/api/obligations', data),
  payObligation: (id: number) =>
    request<{ obligation: Obligation; transaction: Transaction }>('POST', `/api/obligations/${id}/pay`, {}),
};

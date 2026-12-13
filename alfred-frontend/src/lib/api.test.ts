import { afterEach, describe, expect, it, vi } from 'vitest';
import { api, ApiError } from './api';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

afterEach(() => vi.unstubAllGlobals());

describe('api.voice', () => {
  it('uploads the recording to /api/voice and returns the answer (never undefined)', async () => {
    const fetchMock = vi.fn().mockResolvedValue(json({ intent: 'expense', reply: 'ok', transcript: 'سلام' }));
    vi.stubGlobal('fetch', fetchMock);

    const pending = api.voice(new Blob(['x'], { type: 'audio/webm' }));
    expect(pending).toBeInstanceOf(Promise);

    const res = await pending;
    expect(res.transcript).toBe('سلام');

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('/api/voice');
    expect(init.method).toBe('POST');
    expect(init.body).toBeInstanceOf(FormData);
    const file = (init.body as FormData).get('audio') as File;
    expect(file.name).toBe('voice.webm');
  });

  it('names mp4 recordings (Safari) voice.mp4', async () => {
    const fetchMock = vi.fn().mockResolvedValue(json({ intent: 'unknown', reply: '', transcript: '' }));
    vi.stubGlobal('fetch', fetchMock);
    await api.voice(new Blob(['x'], { type: 'audio/mp4' }));
    const file = (fetchMock.mock.calls[0][1].body as FormData).get('audio') as File;
    expect(file.name).toBe('voice.mp4');
  });

  it('turns a 503 (STT not enabled) into a Persian ApiError', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(json({ error: 'stt disabled' }, 503)));
    await expect(api.voice(new Blob(['x'], { type: 'audio/webm' }))).rejects.toMatchObject({
      name: 'ApiError',
      status: 503,
    });
    await expect(api.voice(new Blob(['x'], { type: 'audio/webm' }))).rejects.toBeInstanceOf(ApiError);
  });
});

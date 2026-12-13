# AlFRED Finance

AlFRED is a Persian-language (RTL) personal finance assistant. You can record expenses and income by text, voice, or a receipt photo, track instalments and debts on a Jalali calendar, and see monthly, quarterly, and yearly reports.

**Status: early implementation.** Both a frontend and a backend exist in this repository. The backend has automated tests; the frontend has three automated tests covering only `api.voice`. No accuracy or performance benchmarks have been run (see [Testing and evaluation status](#testing-and-evaluation-status)).

## Implemented features

Based on the source code and its documentation:

- **Chat assistant:** rule-based Persian intent detection (expense, income, report, debts) with amount, Jalali-date, and category extraction.
- **Draft-and-confirm flow:** `/api/chat`, `/api/voice`, and `/api/receipts` return only a *draft*. A transaction is saved only after the user confirms and the frontend calls `POST /api/transactions`.
- **Transactions and obligations:** create, list, and delete transactions; create instalments/debts and mark them paid (payment also records the expense in one database transaction).
- **Jalali calendar:** monthly view with per-day events and overdue markers.
- **Reports:** period totals, category shares, bar series, and comparison with the previous period.
- **Optional services:** speech-to-text (`faster-whisper`), text-to-speech (`edge-tts`, optional Piper), and receipt OCR (`pytesseract` + Tesseract with Persian data). The main server runs without them; the related endpoints return `503`.

## Architecture

```
Frontend (React, RTL)
   │  HTTP + x-api-key
   ▼
main-server ──── agent-core (library, same process)
   │   │  └─ tools (OCR → Python worker)
   │   ├──HTTP──► tts (127.0.0.1:4001) ──► Python worker (edge-tts | piper)
   │   └──HTTP──► stt (127.0.0.1:4002) ──► Python worker (faster-whisper)
   ▼
SQLite
```

Key decisions (details in `alfred-backend-v2/docs/ARCHITECTURE.md`): amounts are integer Toman; dates are stored as Gregorian ISO and displayed as Jalali; "today" follows Tehran time; the assistant never writes to the ledger without confirmation.

## Technologies

- **Frontend:** React 19, TypeScript, Vite, React Router, Tailwind CSS 4, Vazirmatn font, Lucide icons.
- **Backend:** Node.js ≥ 22, Express 4, `better-sqlite3`, `jalaali-js`, `multer`.
- **Python workers:** `faster-whisper` (STT), `edge-tts` / Piper (TTS), `pytesseract` + Pillow (OCR).

## Repository structure

```
alfred-alfred-frontend/       React + Vite app (pages: Home, Voice, Receipt, Calendar, Reports, Chat)
alfred-backend-v2/
  main-server/         Express API + SQLite
  agent-core/          Persian intent, amount, date, category, reply logic
  tools/               Receipt OCR
  tts/  stt/           Optional speech services (Node server + Python worker)
  shared/              Node↔Python persistent worker bridge
  test/                Automated tests
  docs/                ARCHITECTURE.md, API.md
docs/                  Proposal, architecture notes, evaluation plan, limitations
```

## Testing and evaluation status

Checked on 2026-12-13 (Node v22.23.5):

| Area | Result |
|---|---|
| Backend automated tests (`npm test`) | **19 / 19 passed in GitHub Actions** |
| Frontend `npm run typecheck` / `npm run build` | **Passed in GitHub Actions** (after fixing a stray `return` in `src/lib/api.ts` that made voice requests return `undefined`) |
| Frontend automated tests (`npm test`, Vitest) | **3 / 3 passed in GitHub Actions** — cover only `api.voice`; the rest of the frontend is untested |
| OCR (Tesseract) and Piper TTS | Written, **not executed** in a real environment (per `ARCHITECTURE.md`) |
| OCR accuracy, field extraction accuracy, latency, throughput, concurrency, reliability | **Not measured** |

The backend tests cover amount/date parsing, intent detection, the chat → draft → confirm → report flow, transaction validation, API-key enforcement, 503/502 degradation, the Python worker bridge, and the TTS/STT services using injected or fake workers. They do not exercise real speech or OCR models. The evaluation protocol is in `docs/EVALUATION_PLAN.md`; no results are claimed.

## Current limitations

- Single-user only; there are no accounts or login.
- The assistant is rule-based (keywords + amount parsing). A smarter engine can replace it through `createAgent({ interpret })`.
- Transactions cannot be edited (delete and re-create instead).
- The frontend "More/Settings" page is a placeholder.
- `VITE_API_KEY` is visible to anyone who opens the frontend; it is a development convenience, not authentication.
- Advanced PDF restoration, table reconstruction, and PDF-to-Excel export are **proposed future work**, not implemented.

See `docs/LIMITATIONS.md` for the full list of risks and unmeasured claims.

## Getting started

**Backend**

```bash
cd alfred-backend-v2
npm install
cp .env.example .env        # set ALFRED_API_KEY and ALFRED_INTERNAL_KEY
npm test
npm start                   # main-server on :4000

# optional, one terminal each
pip install -r tts/requirements.txt && npm run start:tts
pip install -r stt/requirements.txt && npm run start:stt
# receipt OCR: set ENABLE_OCR=1, pip install -r tools/requirements.txt,
# and install system Tesseract with Persian data (tesseract-ocr-fas)
```

**Frontend**

```bash
cd alfred-frontend
npm install
cp .env.example .env
npm run dev
```

## Security and privacy

- Never commit real `.env` files or API keys (`.gitignore` excludes them; only `.env.example` is tracked).
- Set `ALFRED_API_KEY` outside local development; without it the server warns that the API is unauthenticated.
- TTS/STT listen on `127.0.0.1` and require an internal key.
- Uploads accept only `audio/*` and `image/*` (max 10 MB, held in memory); SQL queries are parameterized.
- Financial data lives in a local SQLite file (`*.db` is git-ignored). Do not publish real receipts or ledgers; remove personal data from any examples.
- TTS with `edge-tts` is an online engine and sends the reply text to an external service; use Piper for offline operation.

## Research integrity

Keep implemented, tested, and measured claims separate. Do not report accuracy, speed, or capacity without documented tests. Preserve original uploads, keep raw OCR output, and flag uncertain financial values instead of guessing.

## License

No license has been assigned yet. Until one is added, all rights are reserved by the author. Review third-party dependency licenses before choosing one.
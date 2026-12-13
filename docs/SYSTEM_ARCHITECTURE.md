# AlFRED Finance — System Architecture

## 1. Verified repository structure

```text
frontend/   React 19 + TypeScript + Vite + Tailwind CSS
backend/
  main-server/   Express API and SQLite repository
  agent-core/    Rule-based Persian intent and transaction parsing
  tools/         Receipt OCR adapter and Python worker
  stt/           Speech-to-text service and Python worker
  tts/           Text-to-speech service and Python worker
  shared/        Node-to-Python worker bridge
  test/          Node.js automated tests
docs/        Project and evaluation documents
.github/     GitHub Actions workflows
```

## 2. Runtime topology

```text
Browser (React)
    |
    | HTTP; optional x-api-key header
    v
Vite dev proxy (development only)
    |
    v
Express main-server (:4000)
    |---- agent-core (same Node.js process)
    |---- tools / OCR worker (when enabled)
    |---- HTTP ---> STT service (:4002, optional)
    |                  |
    |                  +--> faster-whisper Python worker
    |---- HTTP ---> TTS service (:4001, optional)
    |                  |
    |                  +--> edge-tts or Piper Python worker
    |
    v
SQLite database
```

The frontend development proxy forwards `/api` and `/health` to the backend. It is not a production reverse proxy configuration.

## 3. Main data contracts

- Transaction amounts are positive integer Toman values.
- Transaction dates are stored as Gregorian ISO date strings; Jalali dates are accepted by the API and converted.
- The backend uses Tehran-local date logic for "today".
- The intent parser returns one of: `expense`, `income`, `report`, `debts`, or `unknown`.
- Chat, voice, and receipt parsing return candidate drafts; the frontend confirmation flow then calls `POST /api/transactions`.
- Paying an obligation updates its status and creates the matching expense in one SQLite transaction.

## 4. API and service boundaries

The Express application exposes routes for chat, voice, TTS, receipt OCR, transactions, obligations, calendar, reports, metadata, and health. See `backend/docs/API.md` for request/response details.

The main server can run without optional STT/TTS/OCR services. Unconfigured optional endpoints return a service-unavailable response where applicable.

## 5. Security and deployment caveats

- `ALFRED_API_KEY`, when configured, is checked on `/api/*`; without it, the API is open to reachable clients.
- `VITE_API_KEY` is bundled into frontend code and is visible to browser users. It must not be treated as a secret or authentication system.
- The application currently has no user login or per-user data isolation.
- Optional internal service keys and network binding must be configured according to the deployment environment.
- Do not commit real database files, credentials, or customer documents.

## 6. Verification status

GitHub Actions runs backend tests and frontend typecheck/build. This does not validate OCR/STT/TTS model quality or production deployment behavior. No latency, accuracy, throughput, memory, concurrency, or reliability benchmarks are currently claimed.

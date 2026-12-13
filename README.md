# AlFRED Finance

AlFRED is an early-stage Persian-language personal finance assistant. The repository contains a React/TypeScript frontend and a Node.js/Express backend with SQLite storage.

The project is designed to turn typed text, voice, and receipt-image inputs into reviewable transaction drafts. The frontend provides the confirmation step before it sends a draft to the transaction endpoint.

## Repository structure

```text
frontend/   React 19, TypeScript, Vite, Tailwind CSS
backend/    Express API, SQLite, rule-based Persian parsing
docs/       Proposal, architecture, evaluation plan, limitations
.github/    GitHub Actions workflows
```

## Implemented code paths

- Text input through `POST /api/chat`.
- Voice input through `POST /api/voice`, when the STT service is configured.
- Receipt-image input through `POST /api/receipts`, when OCR is enabled.
- Transaction creation, listing, and deletion.
- Obligations (loans, credit purchases, bills), including payment recording.
- Jalali calendar endpoints and month/quarter/year reports.
- Optional TTS and STT services run as separate processes.
- SQLite persistence; amounts are stored as integer Toman and dates as Gregorian ISO strings.

The intent parser in `backend/agent-core` is rule-based. The presence of OCR/STT/TTS code does not establish that the optional Python models and external engines are installed or operational in every deployment.

## Development

Requirements: Node.js 22 or newer.

Backend:

```bash
cd backend
npm ci
npm test
npm start
```

Frontend (in another terminal):

```bash
cd frontend
npm ci
npm run typecheck
npm run build
npm run dev
```

The Vite development server proxies `/api` and `/health` to `PROXY_TARGET` (default: `http://localhost:4000`). See each package's `.env.example` for configuration.

## Automated checks

GitHub Actions runs:
- Backend Node.js test suite with `npm test`.
- Frontend TypeScript typecheck and production build.

There is currently no frontend automated test suite in the repository. Do not describe frontend behavior as tested until such tests are added and pass.

## Research integrity and measurement

No measured OCR accuracy, Persian speech-recognition accuracy, invoice-field extraction accuracy, latency, throughput, memory use, concurrency limit, or production reliability result is claimed.

Keep these states separate:
1. **Implemented** — code exists.
2. **Tested** — a reproducible test passes.
3. **Measured** — evaluated with a defined dataset, metric, and environment.
4. **Planned** — not yet implemented.

For evaluation, use synthetic or explicitly consented data. Do not publish real financial records, personal identifiers, API keys, or confidential invoices.

## Security notes

- The backend API key is optional in development; configure `ALFRED_API_KEY` in a deployment.
- A value prefixed with `VITE_` is included in browser-visible frontend code. `VITE_API_KEY` is therefore not a secret and must not be treated as user authentication.
- The current backend is single-user and does not implement user accounts or per-user data isolation.
- Review repository visibility before adding real data, credentials, database files, or customer documents.

## License

No license has been assigned. Review ownership and third-party dependency licenses before choosing one.

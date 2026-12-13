# AlFRED Finance

AlFRED is a Persian-language personal finance assistant. This repository combines the supplied frontend and backend source archives with an initial engineering proposal and evaluation plan.

## Repository layout

- `alfred-frontend/` — React 19, TypeScript, Vite frontend.
- `alfred-backend-v2/` — Express API, SQLite persistence, agent core, OCR tools, and optional speech services.
- `docs/` — proposal, architecture notes, evaluation plan, and limitations.

## Backend capabilities documented by the supplied source

The backend README describes workflows for recording expenses using text, voice, and invoice images; Jalali calendar support; reports; and chat. The main server uses Express and SQLite (`better-sqlite3`). Optional services include speech-to-text (`faster-whisper`) and text-to-speech (`edge-tts`, with optional Piper). OCR tooling imports `pytesseract` and Pillow and notes a system Tesseract installation with Persian language data (`tesseract-ocr-fas`).

The backend README states that chat, voice, and receipt endpoints return drafts and that transactions are only saved after user confirmation. This behavior should be re-verified with tests before a release.

## Frontend

The supplied frontend package manifest identifies React, TypeScript, Vite, React Router, Tailwind CSS, and Vazirmatn font dependencies.

## Important status

OCR accuracy, invoice field accuracy, PDF reconstruction quality, latency, throughput, concurrency, and production reliability have **not been benchmarked** in the supplied materials. Advanced PDF restoration and generalized table reconstruction are proposed future work, not claimed completed features.

## Run instructions

See `alfred-backend-v2/README.md` and the package manifests. The backend package requires Node.js `>=22`. Frontend commands are defined in `alfred-frontend/package.json` (`npm run dev`, `npm run build`, `npm run typecheck`).

## Research integrity

Separate implemented, tested, and planned features. Preserve original customer files, retain raw OCR output, and flag uncertain financial values instead of silently guessing. Remove personal and confidential information from any public examples.

## License

No project license is assigned in this initial publication. Review ownership and all third-party dependency licenses before selecting one.

# AlFRED Finance — System Architecture

## Runtime topology

```text
Frontend (React, RTL)
   | HTTP + x-api-key
   v
main-server ---- agent-core (library, same Node.js process)
   |  |---- tools (OCR via Python worker)
   |  |---- HTTP ---> tts (127.0.0.1:4001) ---> Python worker (edge-tts | Piper)
   |  |---- HTTP ---> stt (127.0.0.1:4002) ---> Python worker (faster-whisper)
   v
SQLite
```

## Decisions and rationale

| Decision | Rationale |
|---|---|
| main-server, agent-core, and tools share one process | Data volume and user count are small; extra microservices would add failure modes and operational complexity. |
| TTS and STT run as separate processes | They are heavier, require Python, and should be restartable independently. |
| Persistent Python workers use JSON Lines | Model startup takes seconds; the earlier Audio implementation spawned a fresh process for each request. |
| Amounts are integer Toman | Avoids decimal representation errors; Rial input is converted to Toman during parsing. |
| Dates are stored as Gregorian ISO and displayed as Jalali | Simplifies sorting and date-range queries. |
| “Today” follows Tehran time | Avoids date-boundary errors when the server runs in UTC. |
| The assistant returns drafts | OCR/STT errors should not silently become ledger entries. |
| Installment payment and expense creation share one DB transaction | Both changes commit, or neither does. |

## Decision engine contract

`agent-core/interpret.js` is currently rule-based (keywords and amount parsing). Its contract is:

`interpret(text, {now, source}) → {intent, draft? | period? }`

Supported intents: `expense | income | report | debts | unknown`.

A more advanced engine (language model or JEV) must return the same shape and can be injected through `createAgent({ interpret })`, leaving the rest of the system unchanged. JEV is not defined in this repository; its API contract is required before implementing a client.

## Security

- `ALFRED_API_KEY` protects `/api/*` using a time-constant comparison; without it, the server warns that the API is unauthenticated.
- TTS/STT listen on `127.0.0.1` and require `ALFRED_INTERNAL_KEY`.
- Uploads accept `audio/*` and `image/*`, up to 10 MB, held in memory. Temporary extensions are derived from a MIME allowlist, not the user filename.
- SQL queries are parameterized.
- `VITE_API_KEY` is bundled into client code and is not a secret.

## Not yet implemented or verified

- User accounts and login; the application is currently single-user.
- Transaction editing (delete and recreate is the current workaround).
- The “More/Settings” frontend page is a placeholder.
- Piper and OCR code have not been executed on the target machine because model/system dependencies were unavailable.
- The three frontend tests cover only `api.voice`; other frontend modules are not covered by automated frontend tests.

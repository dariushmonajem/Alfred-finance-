# AlFRED Finance — Limitations and Open Questions

## Current repository limitation

The current GitHub repository contains documentation only. The frontend and backend source archives have not yet been committed here. Consequently, this repository alone cannot establish the exact implementation, dependency versions, database schema, API behavior, or test coverage.

## Unmeasured properties

The following values are unknown until measured:
- OCR accuracy and invoice-field extraction accuracy.
- Speech recognition accuracy for Persian financial amounts.
- Processing latency and throughput.
- Memory consumption and concurrency limits.
- Reliability under malformed, low-quality, or unusually large inputs.

No numerical claims should be made for these properties yet.

## Scope not established as complete

General PDF restoration, layout reconstruction, reliable extraction from arbitrary tables, and production-grade financial document understanding are research directions. They must be labeled as planned unless code and tests demonstrate otherwise.

## Data and security

Financial documents may contain sensitive personal information. Public examples should be synthetic or properly anonymized. API keys, credentials, database files containing real user data, and private invoices must not be committed.

## Required next steps

1. Upload the actual frontend and backend source.
2. Inspect and document the real API routes, storage model, and dependencies.
3. Add automated tests for transaction validation and confirmation.
4. Build a labeled evaluation set for OCR and speech workflows.
5. Measure performance under a documented environment.
6. Update all status statements to distinguish implemented, tested, measured, and planned work.

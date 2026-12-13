# AlFRED Finance — Evaluation Plan

## Existing automated test coverage

The backend uses Node.js' built-in test runner. The existing suite covers Persian amount parsing, intent classification, Jalali date conversion, receipt-total parsing, chat/draft/save/report flows, transaction validation, obligation payments, calendar status, API-key enforcement, and injected/fake OCR/STT/TTS worker behavior.

The frontend uses Vitest. Three automated tests cover only `api.voice`:
1. Voice upload request and non-undefined response.
2. MP4 recording filename selection.
3. HTTP 503 mapping to a Persian `ApiError`.

These tests do not establish coverage of the rest of the frontend. CI is configured to run backend tests, frontend typecheck, frontend tests, and frontend production build.

## Functional tests still required

- Frontend tests for other API methods, forms, navigation, and confirmation flow.
- Browser-level tests for user-visible workflows.
- OCR/STT tests against real models and a labeled dataset.
- Validation that uncertain amounts/dates are surfaced for review.
- End-to-end tests for obligation payment and ledger consistency.

## OCR and speech metrics

For each field, report exact-match accuracy, precision, recall, F1 where applicable, character error rate, numeric-field error rate, and manual-correction rate. Define normalization rules before scoring.

## Performance metrics

Measure end-to-end latency, median and 95th-percentile latency, throughput, peak memory, and failure rate. Record hardware, operating system, software versions, input size, workload, and whether processing is local or remote.

## Reproducibility

Publish dataset size, sampling method, metric definitions, environment, and aggregate results. Use synthetic or explicitly consented data and remove personal identifiers.

## Current measurement status

No measured OCR accuracy, Persian speech-recognition accuracy, invoice-field extraction accuracy, latency, throughput, concurrency, memory, or production reliability results are available. A configured CI workflow is not evidence of a passing run; check the corresponding GitHub Actions result.

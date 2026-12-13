# AlFRED Finance — Evaluation Plan

## Purpose

Define reproducible tests before making claims about correctness, speed, or reliability. Automated functional tests and empirical benchmarks are separate evidence types.

## Existing automated test coverage

The backend uses Node.js' built-in test runner. The current test files cover:

- Persian amount parsing, intent classification, Jalali date conversion, and receipt-total parsing.
- The chat-to-draft-to-save-to-report flow.
- Transaction input validation.
- Obligation payment behavior, including prevention of duplicate payment.
- Calendar overdue status and API-key enforcement.
- Injected STT/TTS/OCR service behavior and unconfigured-service responses.
- Python worker serialization, error handling, crash recovery, timeout recovery, and selected TTS/STT service behavior.

GitHub Actions runs the backend test suite. It also runs frontend TypeScript typechecking and a production build.

There is currently no frontend automated test suite. In particular, browser-side API request behavior, voice-upload filename selection, and frontend error mapping are not covered by automated frontend tests.

## Functional tests still required

| Area | Test | Expected result | Current status |
|---|---|---|---|
| Transaction entry | Valid income/expense input | Draft contains intended fields | Backend parser/API tests exist |
| Confirmation | User rejects a draft | No transaction is committed | Frontend flow not automated |
| Confirmation | User confirms a draft | Exactly one transaction is saved | Backend save path tested; frontend flow not automated |
| Date handling | Supported Persian/Jalali date | Stored and displayed date is consistent | Backend tests exist |
| Arithmetic | Line items and total disagree | Discrepancy is flagged | Not established by current tests |
| Reports | Known transaction fixture | Report totals match independently calculated totals | Backend API test exists |
| Frontend API | Voice upload, request payload, and error mapping | Correct request and typed response/error | No frontend test suite yet |

## Test data

- Use synthetic invoices or documents with known ground truth, or documents used with explicit permission.
- Remove names, addresses, account numbers, phone numbers, and other identifying details.
- Record document type, language, image quality, and ground-truth fields.
- Keep a fixed test set separate from development examples.

## OCR metrics

For each extracted field, report:
- Exact-match accuracy.
- Precision, recall, and F1 where applicable.
- Character error rate for text fields.
- Numeric-field error rate for amounts and dates.
- Percentage of documents requiring manual correction.

Define normalization rules before scoring. Do not count a normalized value as correct if the normalization changes the financial meaning.

## Performance metrics

Measure:
- End-to-end processing time (milliseconds or seconds).
- Median and 95th-percentile latency.
- Throughput (documents/minute) under a stated workload.
- Peak memory use (MB).
- Failure rate over a stated number of trials.

Record hardware, operating system, software versions, input size, and whether processing is local or remote.

## Reproducibility

Publish the test-set size, test procedure, metric formulas, environment, and raw aggregate results. Do not report a single accuracy or speed number without this context.

## Current measurement status

No measured OCR accuracy, Persian speech-recognition accuracy, invoice-field extraction accuracy, latency, throughput, concurrency, memory, or production reliability results are available in this repository. CI pass status must be read from the corresponding GitHub Actions run; adding a workflow does not itself establish a passing result.

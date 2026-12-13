# AlFRED Finance — Evaluation Plan

## Purpose

Define reproducible tests before making claims about correctness, speed, or reliability. No benchmark values are reported in this document.

## Test data

- Use synthetic invoices or documents with known ground truth, or documents used with explicit permission.
- Remove names, addresses, account numbers, phone numbers, and other identifying details.
- Record document type, language, image quality, and ground-truth fields.
- Keep a fixed test set separate from development examples.

## Functional tests

| Area | Test | Expected result |
|---|---|---|
| Transaction entry | Valid income/expense input | Draft contains the intended fields |
| Confirmation | User rejects a draft | No transaction is committed |
| Confirmation | User confirms a draft | Exactly one transaction is saved |
| Date handling | Supported Persian/Jalali date | Stored and displayed date is consistent |
| Arithmetic | Line items and total disagree | Discrepancy is flagged |
| Reports | Known transaction fixture | Report totals match independently calculated totals |

These are proposed tests. Their pass/fail status has not been measured.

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

No measured OCR accuracy, latency, throughput, concurrency, memory, or production reliability results are available in this repository.

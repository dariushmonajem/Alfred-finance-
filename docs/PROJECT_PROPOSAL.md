# AlFRED Finance — Initial Project Proposal

## 1. Summary

AlFRED Finance is an early-stage Persian-language personal finance assistant intended to help an individual record, review, and organize income and expenses. The project emphasizes traceability: financial values should be reviewed by the user, uncertain extraction results should not silently become financial facts, and measurement claims should be supported by reproducible evidence.

This document distinguishes implemented code from tested behavior, measured performance, and planned research.

## 2. Problem statement

Manual entry of financial transactions can be time-consuming. Information may arrive as typed text, spoken input, or invoice/receipt images. These sources differ in structure and reliability. A useful assistant must convert input into a reviewable transaction while exposing uncertainty and validation failures.

## 3. Objectives

- Provide a Persian-language workflow for entering income and expenses.
- Present parsed transaction candidates for user review.
- Organize transactions by date and category.
- Produce summaries and reports.
- Support optional voice and receipt-image input through separate services.
- Preserve uncertainty rather than fabricating missing values.

## 4. Current implementation

The repository currently contains:
- A React 19, TypeScript, and Vite frontend.
- A Node.js/Express backend with SQLite persistence.
- A rule-based Persian intent and transaction parser.
- API routes for chat, voice, receipt images, transactions, obligations, calendar, and reports.
- Optional separate STT and TTS services, plus an OCR worker.
- Backend automated tests and frontend typecheck/build commands.

The existence of optional service code does not prove that the required models, system packages, or runtime services have been installed and validated in a production environment.

## 5. User-facing transaction flow

1. Receive typed text, voice, or a receipt image.
2. Parse candidate fields.
3. Return a draft to the frontend.
4. Let the user review the draft.
5. The frontend sends the confirmed draft to the transaction endpoint.
6. Reports read persisted transactions.

The current API endpoint for transaction creation accepts a valid transaction payload directly. The confirmation step is implemented as an application workflow, not as a server-side authorization or approval protocol.

## 6. Scope and future research

Current code includes basic transaction management, obligations, Jalali calendar views, and reports. Future research includes robust PDF/table reconstruction, stronger extraction methods, export workflows, and evaluation on a labeled dataset. These future items must not be presented as completed features.

## 7. Evaluation

Use synthetic or explicitly consented documents with sensitive information removed. Report field-level precision, recall, exact-match accuracy, arithmetic validation rate, processing latency, and failure cases. Publish dataset size, sampling method, software/hardware environment, and metric definitions with every result.

## 8. Risks and controls

- OCR may confuse digits, separators, and totals: require review and validation.
- Speech recognition may mishear amounts: show recognized text and request user review.
- Date and currency formats may be ambiguous: validate normalized values.
- Financial data is sensitive: minimize collection, restrict access, and avoid public test data.
- A frontend-exposed API key is not a secret and does not provide user authentication.

## 9. Current evidence status

Backend automated tests are present. GitHub Actions is configured to run backend tests and frontend typecheck/build. There is currently no frontend automated test suite in the repository.

No measured OCR accuracy, speech-recognition accuracy, invoice-field extraction accuracy, latency, throughput, memory use, concurrency, or production reliability results are claimed.

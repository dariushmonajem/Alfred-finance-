# AlFRED Finance — Initial Project Proposal

## Summary
AlFRED Finance is an early-stage Persian-language personal finance assistant intended to help an individual record, review, and organize income and expenses. The project emphasizes traceability: uncertain extraction results should not silently become financial facts, and measurement claims must be supported by reproducible evidence.

## Problem
Financial information may arrive as typed text, spoken input, or receipt images. These sources differ in structure and reliability. The system should convert them into reviewable transaction candidates and expose uncertainty.

## Objectives
- Persian-language income and expense entry.
- Draft generation from text, voice, and receipt images.
- User review before the normal transaction-save workflow.
- Transaction, obligation, Jalali calendar, and report views.
- Evidence-based evaluation of extraction quality and performance.

## Current implementation
The repository contains a React 19 / TypeScript / Vite frontend and a Node.js / Express backend with SQLite. The backend includes a rule-based Persian parser, API routes for chat, voice, receipts, transactions, obligations, calendar, and reports, plus optional STT/TTS services and an OCR worker. The frontend has three Vitest tests for `api.voice`; the rest of the frontend is not covered by automated tests.

The normal UI workflow presents a draft for confirmation before saving. The transaction-creation API itself accepts a valid transaction payload directly; confirmation is therefore an application workflow, not a server-side approval or authorization protocol.

## Architecture decisions
The main server, agent core, and OCR tools share one Node.js process. TTS and STT run separately because they are heavier Python-backed services. Persistent Python workers communicate using JSON Lines. Amounts are stored as integer Toman, dates as Gregorian ISO and displayed as Jalali, and “today” follows Tehran time. Installment payment and its expense record are intended to be atomic in one SQLite transaction.

## Evaluation
Use synthetic or explicitly consented documents with sensitive information removed. Report field-level exact-match accuracy, precision, recall, F1, character error rate, arithmetic validation rate, latency, throughput, and failure cases. Publish dataset size, sampling method, metric definitions, and software/hardware environment.

## Risks and controls
- OCR may confuse digits, separators, and totals: require review and validation.
- Speech recognition may mishear amounts: show recognized text and request review.
- Date and currency formats may be ambiguous: validate normalized values.
- Financial data is sensitive: minimize collection and avoid public test data.
- A frontend-exposed API key is not a secret and does not provide user authentication.

## Current evidence status
The backend has automated tests. Three frontend tests cover only `api.voice`. CI is configured for backend tests, frontend typecheck, frontend tests, and frontend build; actual pass status must be verified from a GitHub Actions run. No measured OCR accuracy, speech accuracy, latency, throughput, memory, concurrency, or production reliability results are claimed.

# AlFRED Finance — Limitations and Open Questions

## 1. Application maturity

The repository contains frontend and backend source code, but the project remains early-stage. Presence of a feature in source code does not establish that it is fully tested, measured, or production-ready.

## 2. Test coverage

- Backend automated tests are present and are run by GitHub Actions.
- Frontend typecheck and production build are run by GitHub Actions.
- There is currently no frontend automated test suite in the repository.
- CI does not install or validate optional Python OCR/STT/TTS dependencies or model files.

## 3. Unmeasured properties

The following values are unknown until measured with a defined dataset and environment:
- OCR accuracy and invoice-field extraction accuracy.
- Persian speech-recognition accuracy, especially for amounts and dates.
- Processing latency and throughput.
- Memory consumption and concurrency limits.
- Reliability under malformed, low-quality, or unusually large inputs.

No numerical claims should be made for these properties without reproducible measurements.

## 4. Functional limitations

- The intent parser is rule-based, not a trained or general-purpose language model.
- The application is single-user; it has no login or per-user data isolation.
- Transaction editing is not implemented; records can be deleted and entered again.
- Optional OCR, STT, and TTS services require external packages, system dependencies, and/or model files. Their presence in the repository is not proof of successful deployment.
- General PDF restoration, layout reconstruction, and reliable extraction from arbitrary tables are not established as implemented features.

## 5. Security and data handling

- `VITE_API_KEY` is visible in the browser bundle and is not a secret.
- The backend API is unauthenticated when `ALFRED_API_KEY` is unset.
- Financial documents may contain sensitive personal information. Public examples should be synthetic or properly anonymized.
- Never commit API keys, credentials, database files containing real user data, or private invoices.

## 6. Required next steps

1. Add automated frontend tests for API request behavior and error handling.
2. Validate optional OCR/STT/TTS services in a documented runtime environment.
3. Build a labeled, privacy-safe evaluation set for OCR and Persian speech input.
4. Measure latency, throughput, memory use, and failure rates under a stated workload.
5. Design authentication and per-user data isolation before multi-user deployment.
6. Add transaction editing and verify its data-integrity behavior.
7. Keep all project documents synchronized with source code and test results.

# AlFRED Finance — Limitations

- Single-user application; no accounts or per-user data isolation.
- The intent parser is rule-based, not a trained general-purpose language model.
- Transaction editing is not implemented; delete and recreate is the current workaround.
- The “More/Settings” frontend page is a placeholder.
- Frontend automated tests currently cover only `api.voice` (three Vitest tests); other frontend behavior is not covered.
- OCR, Piper, and STT depend on external Python packages, system libraries, and model files; repository code alone does not prove they run in a target environment.
- `VITE_API_KEY` is visible in the browser bundle and is not a secret.
- If `ALFRED_API_KEY` is unset, the backend API is unauthenticated to reachable clients.
- OCR accuracy, speech recognition accuracy, field extraction accuracy, latency, throughput, memory use, concurrency, and production reliability have not been measured.
- Advanced PDF restoration, generalized table reconstruction, and PDF-to-Excel export are not established as implemented features.

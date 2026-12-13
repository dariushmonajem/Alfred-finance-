# AlFRED Finance — Initial Architecture Notes

## Status and evidence

This document is a provisional architecture outline based on the project description and previously supplied materials. The source archives are not currently present in this GitHub repository, so module boundaries and implementation details must be verified after source upload.

## Proposed logical components

```text
User
 |
 v
Persian-language interface
 |
 v
Application API
 |
 +--> Transaction and validation logic
 |
 +--> Optional speech input/output adapters
 |
 +--> Optional invoice image/OCR adapter
 |
 v
Persistent transaction storage
 |
 v
Reports and export
```

## Data flow

1. Input is received and retained in its original form where practical.
2. Parsing produces candidate fields such as amount, date, description, and category.
3. Normalization converts supported digit/date formats while retaining the original value.
4. Validation checks required fields and arithmetic consistency.
5. The user reviews the proposed transaction.
6. Persistence occurs only after confirmation, if this behavior is verified in implementation.
7. Reporting reads confirmed records.

## Previously reported technology choices

Earlier project materials were described as including React, TypeScript, and Vite on the frontend, and Node.js/Express with SQLite on the backend. OCR and speech components were also mentioned. These are provisional notes, not independently verified implementation facts in the current repository.

## Design requirements

- Keep input adapters separate from financial validation.
- Preserve raw input and normalized values separately.
- Never silently invent a missing amount, date, or merchant.
- Make persistence and user confirmation explicit.
- Keep secrets out of source control.
- Log errors without exposing sensitive financial content.

## Verification required

After the source archives are uploaded, inspect actual routes, database schema, OCR engine/configuration, speech providers, and frontend API calls. Update this document to match the code, not the other way around.

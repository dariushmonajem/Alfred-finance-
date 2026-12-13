# AlFRED Finance — Initial Project Proposal

## 1. Summary

AlFRED Finance is a proposed Persian-language personal finance assistant intended to help an individual record, review, and organize income and expenses. The project emphasizes traceability: financial values should be confirmed by the user, uncertain extraction results should be flagged, and the system should not silently convert guesses into financial facts.

This is an initial proposal, not a claim that every described capability is already implemented or validated.

## 2. Problem statement

Manual entry of financial transactions can be time-consuming. Information may arrive as typed text, spoken input, or invoice/receipt images. These sources differ in structure and reliability. A useful assistant must convert input into a reviewable transaction while preserving the original evidence and allowing correction.

## 3. Objectives

- Provide a Persian-language workflow for entering income and expenses.
- Support review and correction before a transaction is committed.
- Organize transactions by date and category.
- Produce understandable summaries and reports.
- Explore voice and image-assisted entry as optional input methods.
- Preserve uncertainty and provenance instead of fabricating missing values.

## 4. Proposed workflow

1. Receive typed text, voice, or an image.
2. Extract candidate transaction fields.
3. Normalize dates, Persian/Arabic digits, and currency notation.
4. Validate arithmetic and required fields.
5. Present a draft to the user.
6. Save only after explicit confirmation.
7. Make the saved record available to reports and export.

The exact workflow must be checked against the uploaded source code and tested before being described as implemented.

## 5. Scope

### Initial scope
- Transaction entry and review.
- Income/expense organization.
- Date-aware records and summaries.
- Persian-language user experience.

### Research and future scope
- OCR-based invoice extraction.
- Speech-to-text and text-to-speech integration.
- Robust table and PDF reconstruction.
- Excel export and data-quality checks.

Future scope must not be presented as completed functionality.

## 6. Evaluation

Evaluation should use consented or synthetic documents with sensitive information removed. Report field-level precision, recall, and exact-match accuracy; arithmetic validation rate; processing latency; and failure cases. Publish dataset size, sampling method, software/hardware environment, and metric definitions with every result.

## 7. Risks and controls

- OCR may confuse digits, separators, and totals: require review and validation.
- Speech recognition may mishear amounts: show recognized text and request confirmation.
- Date and currency formats may be ambiguous: preserve the raw input and expose normalized values.
- Personal financial data is sensitive: minimize collection, restrict access, and avoid public test data.

## 8. Current status

At the time of this document, the GitHub repository contains documentation only. Frontend and backend source archives still need to be uploaded and reviewed. No performance or accuracy results are claimed.

# Changelog

## v0.1.0 — 2026-12-15

- Initial GitHub Pages-ready offline pilot, responsive light/dark UI, four primary screens.
- Start/end capture with manual fallback, local numeric template OCR, crop controls, required confirmation, decimal arithmetic, photo compression and retention settings.
- IndexedDB persistence, active-trip recovery design, revision guard, searchable log, historical entry, editing, soft deletion and recovery, duplicate warnings, saved locations/purposes, return and repeat trip.
- Monthly/custom-range reporting, purpose totals, YTD, configurable reimbursement, CSV/print, validated JSON backup and replacement restore.
- PWA manifest, icons, local resource cache. No external services.
- Divergence from approved architecture: bundled digit matcher replaces Tesseract.js (dependency retrieval blocked); download and print instead of native XLSX/PDF or dedicated Web Share integration. Physical-device and full browser integration validation pending. Not a production release.

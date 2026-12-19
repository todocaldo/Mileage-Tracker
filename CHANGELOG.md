# Changelog

## v0.1.1 — 2026-12-18

- Added locally bundled Tesseract.js 7.0.0, generic WebAssembly LSTM core and English trained data. The service worker includes all runtime OCR assets.
- Added automatic dashboard-region scanning, alternate crop/contrast passes, contextual odometer/miles parsing and manual crop fallback.
- Improved capture layout: confirmation and manual entry appear ahead of the crop preview. Stale OCR jobs cannot overwrite manual edits or newer captures.
- Preserved existing database source, schema, IDs, records, settings and backup format. Cache version incremented.
- Browser and physical-device acceptance testing remains pending. See TESTING.md.
- Private test images and readings excluded from public deployment files.


## v0.1.0 — 2026-12-15

- Initial GitHub Pages-ready offline pilot, responsive light/dark UI, four primary screens.
- Start/end capture with manual fallback, local numeric template OCR, crop controls, required confirmation, decimal arithmetic, photo compression and retention settings.
- IndexedDB persistence, active-trip recovery design, revision guard, searchable log, historical entry, editing, soft deletion and recovery, duplicate warnings, saved locations/purposes, return and repeat trip.
- Monthly/custom-range reporting, purpose totals, YTD, configurable reimbursement, CSV/print, validated JSON backup and replacement restore.
- PWA manifest, icons, local resource cache. No external services.
- Divergence from approved architecture: bundled digit matcher replaces Tesseract.js (dependency retrieval blocked); download and print instead of native XLSX/PDF or dedicated Web Share integration. Physical-device and full browser integration validation pending. Not a production release.

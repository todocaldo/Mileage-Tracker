# v0.1.0 testing record

## Actually executed in build environment

- `node --check` on app.js, database.js, ocr.js and service-worker.js: syntax verification.
- `tests/unit_test.cjs`: exact decimal arithmetic, invalid mileage formats, leap-date validation, valid backup, cross-midnight timestamps, rejection of duplicate IDs, reversed odometer, invalid dates, unsafe image MIME, invalid rate, unsupported version and reversed timestamps.
- Synthetic pixel OCR fixtures: 3 printed-digit images (including decimal, both contrast polarities), 1 seven-segment image, 1 blank image. All four numeric images recognized exactly and blank rejected after adjusting segment gap handling. This is not an accuracy measurement on real dashboard photos. The test mocks Canvas drawing with pre-sized raw pixels; actual browser image decode/crop is not covered.
- Attempted Chromium Playwright integration test: blocked at initial navigation (`net::ERR_BLOCKED_BY_ADMINISTRATOR`), before exercising the UI. No browser or physical-device test passed or was claimed. The provided integration script is repeatable in a normal Chromium environment.

## Repeatable automated tests

From root, with Node.js installed:

```
node --check app.js
node --check database.js
node --check ocr.js
node --check service-worker.js
python tests/ocr_fixtures.py /tmp/mileage-ocr.json
node tests/unit_test.cjs /tmp/mileage-ocr.json
```

The fixture generator needs Pillow and DejaVu fonts at the listed Linux paths. The unit test can run without the fixture argument for logic-only checks. On Windows substitute a local temp file path. For the full browser test, install Python Playwright/Pillow and Chromium, start `python -m http.server 8765` from the root, then `python tests/test_app.py` in another terminal. Set environment variables `CHROMIUM` and `MILEAGE_URL` if paths differ. Test uses a disposable browser context and sample data. The script was authored but blocked in this environment; it may require adjustment on your machine. It checks UI actions, invalid mileage, reload recovery, filtering, deletion, backup/restore, CSV and offline OCR.

## Physical-device acceptance checklist (not yet performed)

| ID | Procedure | Expected result |
|---|---|---|
| 01 | Install from HTTPS on iOS and Android | Home screen icon; app opens; offline-ready status |
| 02 | Start at 32481.6, end at 32506.4 | 24.8 miles; one completed record |
| 03 | Close after confirming start, reopen next day | Same active trip recovered; original reporting date |
| 04 | Start before midnight, end after midnight | Reporting date is start date; timestamps correct |
| 05 | Try end lower than start; try invalid text | Block save; explain issue |
| 06 | Choose blank/glared photo, deny camera | Manual fallback; no silent auto-save |
| 07 | Take actual daylight/night photos; crop and recognize | Verify all digits; record exact-match and time |
| 08 | Enter corrected reading after OCR | Confirmed reading persists; correct distance |
| 09 | Enable airplane mode after cache ready; relaunch | App loads; camera/library, OCR and save work offline |
| 10 | Historical trip on last day of prior month | Correct monthly filter; custom dates work |
| 11 | Edit, delete and recover record | Totals follow changes; deleted excluded until recovery |
| 12 | Try duplicate historical trip | Confirmation warning |
| 13 | Export CSV, open in Excel | Accurate mileage, dates, columns and totals |
| 14 | Print/Save PDF from Reports | Readable report; controls not printed |
| 15 | Export JSON, restore in separate test profile | Trips/settings/photos/active trip preserved |
| 16 | Restore malformed JSON or reversed mileage | Reject without altering data |
| 17 | Try two windows editing same data | Stale revision cannot overwrite new record |
| 18 | Upload next version at same URL, close/reopen | Prior records survive (future release test) |
| 19 | Save many photos, inspect storage estimate | Acceptable save time and space; errors don't destroy data |
| 20 | Try 10 real trips | Typical capture target ~15 seconds; log accuracy |

## Suggested OCR field trial

Take 10 daylight and 10 nighttime pictures of your actual total odometer from normal parked position. For each: expected reading, suggested reading, exact match yes/no, crop needed, capture-to-confirm seconds, lighting and display type. Goal: >=90% exact on clear photos and 100% human confirmation, typical capture <=15 seconds. No accuracy claim until measured. If performance is poor, prioritize vehicle-specific crops and improved OCR/Tesseract integration before more reporting features. Continue using a parallel mileage log until persistence and exports are verified.

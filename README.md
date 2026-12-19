# Mileage Tracker v0.1.1 — offline pilot

A mobile-first, no-account mileage log. All business records and photos are local. **This is an experimental test release, not yet a validated reimbursement system.** Use it only while parked, and keep your existing mileage records until the device tests pass.

## Upgrade an existing v0.1.0 installation (recommended)
1. **Before updating**, open the installed app, export a complete JSON backup from Settings, and verify it is saved outside the browser. Never upload that backup or odometer photos to GitHub.
2. Update the files in your **existing repository**, at the same branch and repository root. Upload the whole extracted package together, including the vendor/tesseract/ folder with all its files. Do not create a different repository or change your URL; that can create a separate local data store. An old version-specific HTML entry point may remain in the repository, but launch from the usual root URL.
3. Wait for GitHub Pages to finish deployment. Connect your iPhone to Wi-Fi, open the home-screen app, close it completely, then reopen it. The new worker pre-caches about 7 MB of OCR resources; allow it time to install. If it still displays v0.1.0, also close any other Safari tabs running the app, wait briefly and reopen. Check **Settings → About** for v0.1.1 and wait for Offline ready. Do not remove the home-screen icon or clear website data.
4. Check that existing trips are still present before recording new trips. The IndexedDB code, name and schema are unchanged; no migration is necessary. Actual iPhone upgrade and offline operation still need verification.
5. Select Choose photo using a test image; compare the suggested mileage against the display. Try a fresh photo from the driver's seat while parked. With Offline ready shown, test again in airplane mode.

## Deploy to GitHub Pages (free), if installing for the first time

1. Unzip the release. Create a **new public** GitHub repository called `mileage-tracker` (or another name). Do not upload personal photos, exports or backups.
2. Upload the contents of the extracted folder to the repository root (including `assets/`, `manifest.webmanifest`, `service-worker.js`, `index.html`, and the JS/CSS files). Keep folder names and relative paths unchanged. The versioned HTML file is an identical entry point; it is not a standalone app. Include the entire vendor/tesseract/ directory. Upload it too because the service worker caches it. `tests/` and documentation are optional for operation. `.nojekyll` is an optional empty file.
3. Commit to `main`. In repository **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
4. Use the URL displayed by GitHub Pages when published (normally `https://YOUR-USERNAME.github.io/mileage-tracker/`). Open in your phone's normal browser while online. Wait for **Offline ready**. Do not open the HTML from Downloads or a GitHub raw-file link; service workers require HTTPS or localhost.
5. Install using the directions below. Open the installed app while online, wait for **Offline ready**, then test airplane mode. Use the installed app consistently; Safari and its home-screen app may use different local storage containers.

### iPhone
Open the URL in Safari. Tap Share, then **Add to Home Screen** (you may need to scroll or edit actions). Confirm the name and Add. Open the icon. If asked, allow camera access. If the camera cannot capture from the web app, choose a JPEG/PNG photo from the library or enter the reading manually. Test downloads, printing and backup restoration from the installed app.

### Android
Open the URL in Chrome. Tap the three-dot menu, then **Install app** or **Add to Home screen**, depending on Chrome/device. Open the icon and confirm the offline-ready status. If capture fails, use Choose photo or manual entry.

### Desktop test (optional)
From the extracted project root run `python -m http.server 8765`, then navigate to `http://localhost:8765/` in a normal browser. This is a different storage origin from GitHub Pages; do not expect its records to transfer automatically. Stop the server with Ctrl+C.

## First trip

- Home → Start Trip → Take photo or Choose photo. Crop by dragging over the **total** odometer digits only (not Trip A/B), then Recognize crop. Recognition first runs automatically against likely dashboard regions. Verify each digit and decimal, correct as needed, then Confirm and start trip. Alternatively type the reading. Previous ending mileage can be reused only after checking the current display.
- The trip is saved on confirmation; close and reopen to verify recovery. Edit active trip details if desired. Locations and purpose are optional until later.
- At your destination, park, tap End Trip, enter or photograph the reading, confirm and save. Distance is calculated to thousandths of a mile. The completed trip is saved before the details form opens; close it to finish later.
- Trip Log → Edit / view to complete or correct details, see retained photos, or delete a record. Deleted completed trips can be recovered through the log. Return trip and Duplicate start a fresh trip with reused details, never reuse its date or readings automatically.
- Reports → choose month or date range → Apply period. A date range takes precedence over month. Export CSV or Print / Save PDF. Incomplete records are marked and included in totals, so complete them before submitting. Use Settings to configure employee, vehicle and optional reimbursement rate; no rate is assumed.
- Settings → save locations and purposes (one per line). Browser autocomplete support varies. Enter a vehicle label if needed. Only one active trip is permitted. Historical records have no invented time values.

## Data and backup

IndexedDB stores a versioned, atomic state record, with a revision check to prevent stale tabs overwriting newer data. Trip IDs are generated locally. Save operations are explicit confirmations; unconfirmed form entries/photos are not saved. The stored trip's reporting date is the local date at confirmed start; timestamps use ISO UTC. The app has no account, cloud sync, analytics or runtime network OCR. All application resources are cached by a service worker after initial setup.

**Important:** a successful save is not an independent backup. Browser cleanup, storage eviction, device loss, switching browser profiles, changing origins or removing the app can lose access to data. Request persistent storage in Settings (the browser may decline). Export JSON weekly and after monthly reporting; save it outside this browser, and verify you can find it. Backups contain private records and retained images in readable JSON; never upload them to the public repository. The backup indicator means a file was generated, not that you successfully saved it. Restore validates structure, IDs, dates, readings and settings; it replaces all current records, so export a current backup first. Imported JPEG data is format-checked, not forensically authenticated. Current importer limit: 250 MB; photo payload limit 4 million characters per image. Retained images are resized to at most 1600 pixels on the long edge and JPEG-compressed. Turn retention off or purge photos if space is an issue. For large archives, keep external backups; v0.1.1 rewrites the entire state on each commit, which may become slow over years of photos. Use a new release with separate photo records before relying on large archives. No encryption beyond device/browser protections. Keep device access secured.

## OCR in v0.1.1
The application now includes Tesseract.js 7.0.0, a generic WebAssembly LSTM core and English trained recognition data, under vendor/tesseract/. They are hosted with the app and cached locally, without a CDN, account, or external OCR service. The existing digit-template recognizer is retained as a fallback for manually selected crops.

For a normal portrait dashboard photo, the app scans a low central band for a labeled odometer value and tries alternate crop positions and grayscale contrast. This is based on a typical instrument cluster layout. It does **not** predict a reading from the previous trip or hard-code any mileage. If the band fails, it scans the wider image for explicit odometer/miles text or a standalone numeric close-up. The input remains editable during recognition and a late OCR result will not overwrite manual edits. Every suggestion requires confirmation. If necessary, drag a tight crop around only the total-mileage digits and tap Recognize crop.

Browser worker initialization, phone camera integration, offline caching, upgrades and capture speed require physical-device acceptance testing. Verify on the intended device before relying on automatic recognition. Tilted, differently framed or glared photos can fail. Retake or enter manually.

No private pictures or personal mileage readings are included in the deployment package. Do not upload your test photo files.

## Updating later

Export and verify a backup first. Use the same repository URL, browser profile and installation. Upload all updated app files together. Future releases must change the service worker cache version, preserve the IndexedDB name/schema or migrate explicitly, and test upgrades. A new worker may wait until all old app tabs are closed. Do not delete browser site data to force an update. This first release has no prior version to migrate; upgrade testing remains pending.

## Included files

`index.html`, `Mileage_Tracker_v0.1.1.html`, `styles.css`, `app.js`, `database.js`, `ocr.js`, `assets/digit-model.js`, icons, manifest, service worker, README, CHANGELOG, TESTING, and test scripts. No build step, package manager, API key, fonts, backend or external runtime dependency. `tests/generate_assets.py` regenerates the numeric template asset from installed open-source font rasterizations and geometric shapes; the app itself uses system fonts. Do not distribute font files. Optional developer tests use Python/Pillow/Playwright and Node.js.

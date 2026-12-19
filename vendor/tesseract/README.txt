Offline OCR assets
Tesseract.js 7.0.0 (Apache-2.0): browser API and worker, unmodified distributions from the local installed package.
Tesseract.js-core 7.0.0 (Apache-2.0): generic non-SIMD LSTM JavaScript/WASM pair, unmodified.
English recognition data: tessdata_fast eng.traineddata from Debian's tesseract-ocr-eng distribution (Apache-2.0; see eng-COPYRIGHT.txt).
License text and bundled dependency notices are included. The generic core is explicitly selected for compatibility. All five runtime OCR assets are pre-cached by the app service worker on installation. No CDN, network OCR, or account is used.

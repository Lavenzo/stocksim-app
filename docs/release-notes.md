# StockSim — Release Notes

## Version 0.1.0 (27 December 2026)

### Summary

Initial landing page release for the StockSim paper-trading simulator, hosted on GitHub Pages.

### Highlights

- Semantic HTML5 landing page (`index.html`) with title, header, educational disclaimer and footer.
- Responsive stylesheet (`css/styles.css`) with blue gradient header, centered amber disclaimer card and bottom-pinned white footer.
- Dynamic version binding (`js/app.js`) displaying `0.1.0`.
- Local SVG favicon (`assets/favicon.svg`) linked using a relative path for GitHub Pages compatibility.

### Defect Fixes

- **STOCKSIM-001 (Closed):** Added local `assets/favicon.svg` and relative `<link rel="icon">` in `index.html` to resolve the missing `/favicon.ico` HTTP 404 error on GitHub Pages. Verified via live regression testing on commit `0eb2bfb` (`HTTP 200`, SVG icon rendered, zero console errors).

### Verification Status

- Local desktop and mobile verification (`393 × 852`): PASS.
- Local favicon regression verification: PASS (`HTTP 200`, zero console errors).
- Live GitHub Pages deployment (`https://lavenzo.github.io/stocksim-app/`): PASS (`pages-build-deployment #2` on commit `0eb2bfb`).
- Live deployment regression testing: PASS (`10/10` checks passed, `100%`, `assets/favicon.svg` HTTP `200`, zero console errors).
- Independent Playwright QA (`Q1`): Pending.

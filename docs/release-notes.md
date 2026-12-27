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

- STOCKSIM-001: Added a local SVG favicon to resolve the missing favicon HTTP 404 error on GitHub Pages.

### Verification Status

- Local desktop and mobile verification: PASS.
- Initial GitHub Pages deployment: Successful.
- Initial deployment verification identified STOCKSIM-001.
- Favicon fix implemented; deployment regression verification pending.
- Independent Playwright QA (Q1): Pending.

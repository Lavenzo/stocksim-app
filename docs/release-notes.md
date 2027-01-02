# StockSim — Release Notes

## Version 0.3.0 (2 January 2027)

### Summary

Introduces simulated whole-share `BUY` and `SELL` paper trading with `$10,000.00` starting cash, a pure ES Module trading engine (`js/trading.mjs`), and native Node.js unit tests (`tests/trading.test.mjs`).

### Highlights

- Pure ES Module trading engine (`js/trading.mjs`) with integer-cent calculations, atomic order validation, and internal transaction records.
- Paper Trading section (`#trading-section`) showing `$10,000.00` starting cash, `AAPL`/`NVDA`/`MSFT` holdings, `BUY`/`SELL` controls, live price/total preview, and accessible feedback (`#trade-feedback`).
- Native ES Module browser integration (`<script type="module" src="js/app.js">`) with zero external dependencies.
- 33 native Node.js unit tests (`node --test tests/trading.test.mjs`, `TC001`–`TC033`).

### Verification Status

- **Unit Tests (`node --test tests/trading.test.mjs`):** `TC001`–`TC033`, **33/33 PASS** (`77.3755 ms`).
- **Local Functional & Responsive Verification:** Initial `$10,000.00` cash, `BUY`/`SELL` execution, insufficient-holdings rejection with unchanged account state, order preview sync on random refresh, deterministic Refresh 1 (`AAPL $188.70`, `NVDA $127.40`, `MSFT $420.00`), HTTP `200` for `app.js` and `trading.mjs`, targeted desktop and `393 × 852` mobile layout checks (zero horizontal overflow), no application errors observed during the local Console check, and `git diff --check` passed for tracked changes.

### Known Limitations

- Account state is in memory and resets on page reload.
- No transaction history UI.
- No portfolio analytics or profit/loss reporting.
- No real money, brokerage integration, or live market data.
- GitHub Pages ES Module compatibility remains pending deployment verification.
- Independent `Q3` Playwright verification has not started.
- Screen-reader behaviour has not been independently verified.

## Version 0.2.0 (1 January 2027)

### Summary

Adds the simulated stock watchlist (`AAPL`, `NVDA`, `MSFT`) with integer-cent price calculations, manual refresh controls, trend indicators, responsive mobile cards, and a deterministic fixture mode for automated QA.

### Highlights

- Watchlist section (`#watchlist-section`) below `#disclaimer` with **Refresh Prices** button (`#refresh-prices-btn`).
- Integer-cent pricing (`$1.00` minimum floor) with `-300` to `+300` basis-point random simulation in normal mode and actual-price-based change calculations.
- Accessible positive (`▲`), negative (`▼`), and unchanged (`—`) trend badges with `data-trend` and `data-testid` attributes.
- Three-step repeatable `?fixture=deterministic` mode (repeating against current prices) and full state reset on browser reload.
- Responsive mobile layout (`<= 600px`) stacking table rows into labeled cards with zero horizontal overflow.

### Defect Fixes

- **STOCKSIM-002 (Closed):** Updated `#refresh-prices-btn` background colors in `css/styles.css` to `#3b6bbd` (default, `5.22:1`) and `#2b5296` (hover, `7.64:1`) with `#ffffff` text to meet WCAG AA 4.5:1 contrast. Verified via independent QA retesting on 1 January 2027 (`9/9` PASS).

### Verification Status

- Local manual QA (12 scenarios): All 12 scenarios produced satisfactory observed results within the executed scope (initial state, normal refresh math, deterministic Refreshes 1–5 and sequence repetition, reload reset, desktop and iPhone 16 `393 × 852` layouts, keyboard focus/activation, HTTP `200` resources, zero console errors in Microsoft Edge InPrivate, and D1 regression with `Version 0.2.0`).
- `STOCKSIM-002` QA retest (1 January 2027, Microsoft Edge InPrivate, desktop and iPhone 16 `393 × 852`, cache disabled): **9/9 PASS** (`RT-002-01` default button contrast `5.22:1`, `RT-002-02` hover button contrast `7.64:1`, `RT-002-03` `Tab` focus indicator, `RT-002-04` `Enter`-key activation, `RT-002-05` `Space`-key activation, `RT-002-06` deterministic price refresh, `RT-002-07` desktop layout, `RT-002-08` mobile layout/scrolling, `RT-002-09` HTTP `200` for all four core resources and zero console errors).
- **Observed Note:** An asynchronous message channel console error appeared in normal Edge mode but was not reproduced in InPrivate mode (suspected browser extension interference; no StockSim defect established).
- **Outstanding Coverage Items:**
  - Actual `$1.00` minimum-price boundary enforcement.
  - Quantitative color-contrast verification for remaining non-button UI elements (`#refresh-prices-btn` default `5.22:1` and hover `7.64:1` are verified; full application-wide WCAG compliance is not claimed).
- Live GitHub Pages `v0.2.0` deployment verification: Pending.
- Independent Playwright QA (`Q2`): Pending.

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

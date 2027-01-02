# Changelog

All notable changes to StockSim will be documented in this file.

## [0.3.0] - 2027-01-02

### Added

- Pure ES Module trading engine (`js/trading.mjs`) with `$10,000.00` (`1,000,000` cents) starting cash, `BUY`/`SELL` validation, atomic execution, and internal transaction records.
- 33 native Node.js unit tests in `tests/trading.test.mjs` (`TC001`–`TC033`, runnable via `node --test tests/trading.test.mjs`).
- Paper Trading UI (`#trading-section`) in `index.html` and `css/styles.css` with cash balance, holdings, order form, live preview, accessible `role="status"` feedback, and `data-testid` attributes.

### Changed

- Loaded `js/app.js` as a native ES Module (`type="module"`) importing `js/trading.mjs` and wiring live price lookup and order execution.
- Updated `formatUsdCents()` in `js/app.js` to use `Intl.NumberFormat` (`en-US`, `USD`).
- Synchronized version to `0.3.0` across `index.html`, `js/app.js`, and documentation (`README.md`, `docs/requirements.md`, `docs/release-notes.md`, `docs/change-log.md`).

## [0.2.0] - 2027-01-01

### Fixed

- **STOCKSIM-002 (Closed):** Darkened `#refresh-prices-btn` background in `css/styles.css` from `#4c7fd5` to `#3b6bbd` (default, `5.22:1`) and `#2b5296` (hover, `7.64:1`) with `#ffffff` text to meet WCAG AA minimum 4.5:1 text contrast. Verified on 1 January 2027 (`9/9` PASS).

### Added

- Watchlist section (`#watchlist-section`) in `index.html` with `Refresh Prices` button (`#refresh-prices-btn`) and semantic table (`#watchlist-body`).
- Responsive watchlist card, table, trend badge (`up`, `down`, `flat`), and mobile stacked-card styles in `css/styles.css`.
- Integer-cent watchlist simulation, `-300` to `+300` basis-point movements, `$1.00` minimum price floor, and `?fixture=deterministic` three-step sequence in `js/app.js`.
- Stable `data-symbol`, `data-trend`, `data-testid`, and `data-fixture-mode` attributes for Q2 Playwright automation.

### Changed

- Synchronized application version to `0.2.0` in `index.html` and `js/app.js`.
- Updated `README.md`, `docs/requirements.md`, `docs/release-notes.md`, and `docs/change-log.md` for D2 (`0.2.0`).

## [0.1.0] - 2026-12-27

### Fixed

- **STOCKSIM-001:** Added local `assets/favicon.svg` and relative `<link rel="icon">` in `index.html` to prevent `/favicon.ico` 404 errors on GitHub Pages subpath hosting.

### Added

- Semantic landing page (`index.html`) with StockSim title, subtitle, educational disclaimer (`#disclaimer`), and version footer (`#app-version`).
- Responsive stylesheet (`css/styles.css`) with horizontal `#4C7FD5` to `#76ABC7` header gradient, `#f3f5f8` page background, `#fff8e6` disclaimer card, and flex-pinned white footer.
- Version-binding script (`js/app.js`) setting `APP_VERSION = "0.1.0"` on `#app-version` with a missing-element console error guard.
- Project `.gitignore`, `README.md`, and `docs/` (`requirements.md`, `release-notes.md`, `change-log.md`).

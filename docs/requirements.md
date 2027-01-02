# StockSim — Requirements

## 1. Product Overview

StockSim is a fictional paper-trading simulator created for educational purposes. It does not handle real money, connect to any brokerage, or provide financial advice.

## 2. Version 0.1.0 (D1 — Landing Page & Static Hosting)

### 2.1 Content & Structure

- **Browser Title:** `StockSim – Paper Trading Simulator`
- **Main Heading (`<h1>`):** `StockSim`
- **Subtitle:** `A simulated stock investment and trading website for learning.`
- **Disclaimer Section (`#disclaimer`):**
  - Heading: `Disclaimer`
  - Text: `StockSim is a paper-trading simulator only. It uses no real money, has no brokerage connection and gives no financial advice. All prices are fictional simulated values, not market quotes.`
- **Footer:** Displays `Version 0.1.0` with `<span id="app-version">` updated dynamically by JavaScript.
- **Semantic HTML:** Uses `<header>`, `<main>`, `<section>`, and `<footer>`.

### 2.2 Visual & Responsive Design

- **Header:** Horizontal gradient from `#4C7FD5` to `#76ABC7`, centered black text, no top or bottom accent borders.
- **Page Background:** `#f3f5f8` with `Segoe UI, Roboto, Arial, sans-serif` typography and `1.6` line height.
- **Disclaimer Card:** `#fff8e6` background, `#f0a500` border with `6px` left accent, `6px` border radius, subtle shadow, uppercase heading.
- **Footer:** White background pinned to the bottom of the viewport using a flex column layout.
- **Responsive Layout:** Centered `<main>` (`max-width: 800px`) that adapts cleanly to mobile viewports without horizontal overflow.

### 2.3 Technical Constraints

- Plain static HTML, CSS, and JavaScript only; no frameworks, build tools, or external dependencies.
- Relative, case-correct asset paths (`css/styles.css`, `js/app.js`).
- `js/app.js` defines `APP_VERSION = "0.1.0"`, updates `#app-version` via `document.getElementById`, and logs a `console.error` if the element is missing.

## 3. Version 0.2.0 (D2 — Stock Watchlist & Simulated Prices)

### 3.1 Functional & Data Requirements

- **REQ-D2-01 (Watchlist Stocks):** Display `#watchlist-section` below `#disclaimer` inside `<main>` with `AAPL` (Apple Inc.), `NVDA` (NVIDIA Corporation), and `MSFT` (Microsoft Corporation).
- **REQ-D2-02 (Displayed Fields):** Each row displays Symbol, Company, Price (USD formatted `$X.XX`), Change (`+$X.XX` / `-$X.XX` / `$0.00`), and Change (`▲ +X.XX%` / `▼ -X.XX%` / `— 0.00%`).
- **REQ-D2-03 (Integer-Cent Math & Floor):** Store and compute all prices in integer cents with a `$1.00` (`100` cents) minimum floor. Initial prices: `AAPL` `$185.00` (`18500`), `NVDA` `$130.00` (`13000`), `MSFT` `$420.00` (`42000`), with initial change `$0.00` (`— 0.00%`).
- **REQ-D2-04 (Manual Refresh & Simulation):** Clicking **Refresh Prices** (`#refresh-prices-btn`) generates integer basis-point movements in `[-300, +300]` inclusive in normal mode, rounds to the nearest cent, and computes percentage change from the actual rounded prices.
- **REQ-D2-05 (Trend Indicators):** Apply accessible color badges, symbols (`▲`, `▼`, `—`), and `data-trend="up" | "down" | "flat"` attributes on each row (`[data-testid="watchlist-row"]`).
- **REQ-D2-06 (Deterministic Fixture Mode):** Support `?fixture=deterministic` to apply a repeatable three-step basis-point sequence (repeating from Refresh 4 onwards against the current stock prices) and reset all prices and sequence state on browser reload (no `localStorage` persistence in D2).
- **REQ-D2-07 (Responsive Layout):** Render as a table on desktop and stacked labeled cards on mobile (`<= 600px`) with zero horizontal overflow.
- **REQ-D2-08 (Version Synchronization):** Display `Version 0.2.0` in both `js/app.js` (`APP_VERSION`) and `index.html` fallback.
- **REQ-D2-09 (D1 Preservation):** Preserve existing D1 content, IDs (`#disclaimer`, `#app-version`), header/footer styling, and `assets/favicon.svg`, accounting for taller page content and vertical scrolling.

### 3.2 Deterministic Fixture Specification (`?fixture=deterministic`)

Basis-point steps relative to the current stock price:

- **Refresh 1:** `AAPL +200`, `NVDA -200`, `MSFT 0`
- **Refresh 2:** `AAPL -100`, `NVDA 0`, `MSFT +150`
- **Refresh 3:** `AAPL 0`, `NVDA +300`, `MSFT -200`
- **Refresh 4+:** Repeats the three-step basis-point sequence against the current stock prices. Stock prices do not reset when the sequence repeats; only a browser reload resets the prices and sequence index.

Expected values for independent Q2 automation:

| State     |                                     AAPL |                                     NVDA |                                     MSFT |
| --------- | ---------------------------------------: | ---------------------------------------: | ---------------------------------------: |
| Initial   |   `$185.00` (`$0.00`, `— 0.00%`, `flat`) |   `$130.00` (`$0.00`, `— 0.00%`, `flat`) |   `$420.00` (`$0.00`, `— 0.00%`, `flat`) |
| Refresh 1 |   `$188.70` (`+$3.70`, `▲ +2.00%`, `up`) | `$127.40` (`-$2.60`, `▼ -2.00%`, `down`) |   `$420.00` (`$0.00`, `— 0.00%`, `flat`) |
| Refresh 2 | `$186.81` (`-$1.89`, `▼ -1.00%`, `down`) |   `$127.40` (`$0.00`, `— 0.00%`, `flat`) |   `$426.30` (`+$6.30`, `▲ +1.50%`, `up`) |
| Refresh 3 |   `$186.81` (`$0.00`, `— 0.00%`, `flat`) |   `$131.22` (`+$3.82`, `▲ +3.00%`, `up`) | `$417.77` (`-$8.53`, `▼ -2.00%`, `down`) |
| Refresh 4 |   `$190.55` (`+$3.74`, `▲ +2.00%`, `up`) | `$128.60` (`-$2.62`, `▼ -2.00%`, `down`) |   `$417.77` (`$0.00`, `— 0.00%`, `flat`) |
| Refresh 5 | `$188.64` (`-$1.91`, `▼ -1.00%`, `down`) |   `$128.60` (`$0.00`, `— 0.00%`, `flat`) |   `$424.04` (`+$6.27`, `▲ +1.50%`, `up`) |

## 4. Version 0.3.0 (D3 — Simulated Stock Trading)

### 4.1 Functional & Architecture Requirements

- **REQ-D3-01 (Starting Account State):** Initialize in-memory account state with `$10,000.00` (`1,000,000` cents) cash, `0` shares held for `AAPL`, `NVDA`, and `MSFT`, and an empty internal `transactions` array.
- **REQ-D3-02 (Trading UI & Preview):** Provide `#trading-section` below `#watchlist-section` displaying available cash (`#cash-balance`), per-symbol holdings (`#holding-AAPL`, `#holding-NVDA`, `#holding-MSFT`), `BUY`/`SELL` radio controls, stock selector (`#trade-symbol`), whole-share quantity input (`#trade-quantity`), live current price (`#trade-current-price`), estimated total (`#trade-estimated-total`), and **Execute Order** button (`#execute-trade-btn`).
- **REQ-D3-03 (Business Logic & Validation):** Separate pure trading logic into `js/trading.mjs` (`createInitialAccountState`, `calculateTradeValue`, `validateOrder`, `executeTrade`) using integer-cent arithmetic. Reject invalid symbols, sides, non-positive/non-integer quantities, invalid prices, insufficient cash (`BUY`), and insufficient holdings (`SELL`) without mutating account state.
  Reject transaction value, cash balance and holdings quantity overflow beyond JavaScript's safe integer range. Rejected transactions must preserve the existing account state and transaction records.
- **REQ-D3-04 (Execution & Price Sync):** Execute valid orders at the selected stock's current simulated price in `watchlistState`, updating cash, holdings, and internal transaction records. Refreshing watchlist prices updates the order preview immediately.
- **REQ-D3-05 (Accessibility, Responsiveness & Regression):** Provide a persistent live feedback region (`#trade-feedback`, `role="status"`, `aria-live="polite"`, `aria-atomic="true"`), responsive layout with zero horizontal overflow, synchronized `0.3.0` version, and full preservation of D1/D2 functionality and selectors.
- **REQ-D3-06 (Account Lifecycle):** Account cash, holdings and internal transaction records are maintained in memory and reset to their initial state on page reload. Persistent storage is outside D3 scope.

## 5. Planned Checkpoints

- **0.1.0 (D1):** Landing page and GitHub Pages deployment
- **0.2.0 (D2):** Watchlist with deterministic simulated prices
- **0.3.0 (D3):** Buy/sell order entry, cash balance, and quantity validation
- **0.4.0 (D4):** Portfolio, weighted-average cost, P&L, and transaction history
- **0.5.0 (D5):** `localStorage` persistence and reset
- **0.6.0 (D6):** Approved enhancements and CI/CD

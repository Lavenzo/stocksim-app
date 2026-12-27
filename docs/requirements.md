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

## 3. Planned Checkpoints

- **0.1.0 (D1):** Landing page and GitHub Pages deployment
- **0.2.0 (D2):** Watchlist with deterministic simulated prices
- **0.3.0 (D3):** Buy/sell order entry, cash balance, and quantity validation
- **0.4.0 (D4):** Portfolio, weighted-average cost, P&L, and transaction history
- **0.5.0 (D5):** `localStorage` persistence and reset
- **0.6.0 (D6):** Approved enhancements and CI/CD

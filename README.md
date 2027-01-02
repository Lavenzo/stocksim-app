# StockSim

**Version:** `0.3.0`

StockSim is a fictional paper-trading simulator built for learning HTML, CSS, JavaScript, Git, GitHub Pages, and software delivery practices.

> **Disclaimer:** StockSim is a paper-trading simulator only. It uses no real money, has no brokerage connection, and gives no financial advice. All prices are fictional simulated values, not market quotes.

## Features (v0.3.0)

- **Stock Watchlist:** Displays fictional USD prices for `AAPL` (Apple Inc.), `NVDA` (NVIDIA Corporation), and `MSFT` (Microsoft Corporation) using integer-cent calculations.
- **Manual Price Simulation:** Clicking **Refresh Prices** updates prices by `-300` to `+300` basis points (minimum `$1.00` floor) and displays signed dollar/percentage changes with trend indicators (`▲`, `▼`, `—`).
- **Deterministic Fixture Mode:** Append `?fixture=deterministic` to the URL for repeatable three-step price movements used in automated QA.
- **Simulated Paper Trading:** Starts with `$10,000.00` cash, supports whole-share `BUY` and `SELL` orders at the current simulated price, displays live order previews, and rejects invalid orders without mutating account state.
- **Responsive Design:** Adapts cleanly between desktop layouts and stacked mobile cards.

## Tech Stack

- Plain static **HTML5**, **CSS3**, and **vanilla JavaScript (native ES Modules)** — zero external dependencies or build tools
- Hosted via **GitHub Pages**

## Project Structure

```text
stocksim-app/
├── index.html
├── assets/
│   └── favicon.svg
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   └── trading.mjs
├── tests/
│   └── trading.test.mjs
└── docs/
    ├── requirements.md
    ├── release-notes.md
    └── change-log.md
```

## Local Preview & Unit Tests

- **Preview:** Serve `index.html` over HTTP (e.g., VS Code **Live Server** / **Five Server** on `http://localhost:5500`; ES Modules require HTTP/HTTPS).
- **Unit Tests:** Run Node's built-in test runner from `stocksim-app`:
  ```powershell
  node --test tests/trading.test.mjs
  ```

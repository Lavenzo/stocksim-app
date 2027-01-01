# StockSim

**Version:** `0.2.0`

StockSim is a fictional paper-trading simulator built for learning HTML, CSS, JavaScript, Git, GitHub Pages, and software delivery practices.

> **Disclaimer:** StockSim is a paper-trading simulator only. It uses no real money, has no brokerage connection, and gives no financial advice. All prices are fictional simulated values, not market quotes.

## Features (v0.2.0)

- **Stock Watchlist:** Displays fictional USD prices for `AAPL` (Apple Inc.), `NVDA` (NVIDIA Corporation), and `MSFT` (Microsoft Corporation) using integer-cent calculations.
- **Manual Price Simulation:** Clicking **Refresh Prices** updates prices by `-300` to `+300` basis points (minimum `$1.00` floor) and displays signed dollar/percentage changes with trend indicators (`▲`, `▼`, `—`).
- **Deterministic Fixture Mode:** Append `?fixture=deterministic` to the URL for repeatable three-step price movements used in automated QA.
- **Responsive Design:** Adapts cleanly between desktop tables and stacked mobile cards.

## Tech Stack

- Plain static **HTML5**, **CSS3**, and **JavaScript** (no frameworks, build tools, or external dependencies)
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
│   └── app.js
└── docs/
    ├── requirements.md
    ├── release-notes.md
    └── change-log.md
```

## Local Preview

Open the `stocksim-app` folder in VS Code and serve `index.html` using **Live Server** or **Five Server** (for example, on `http://localhost:5500`).

## Documentation

- [Requirements](docs/requirements.md)
- [Release Notes](docs/release-notes.md)
- [Change Log](docs/change-log.md)

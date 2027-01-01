const APP_VERSION = "0.2.0";
const MIN_PRICE_CENTS = 100;
const MIN_BASIS_POINTS = -300;
const MAX_BASIS_POINTS = 300;

const INITIAL_STOCKS = [
  { symbol: "AAPL", name: "Apple Inc.", priceCents: 18500 },
  { symbol: "NVDA", name: "NVIDIA Corporation", priceCents: 13000 },
  { symbol: "MSFT", name: "Microsoft Corporation", priceCents: 42000 },
];

const DETERMINISTIC_STEPS = [
  { AAPL: 200, NVDA: -200, MSFT: 0 },
  { AAPL: -100, NVDA: 0, MSFT: 150 },
  { AAPL: 0, NVDA: 300, MSFT: -200 },
];

let watchlistState = createInitialWatchlistState();
let deterministicStepIndex = 0;

function createInitialWatchlistState() {
  return INITIAL_STOCKS.map((stock) => ({
    symbol: stock.symbol,
    name: stock.name,
    priceCents: stock.priceCents,
    previousPriceCents: stock.priceCents,
  }));
}

function isDeterministicMode() {
  const params = new URLSearchParams(window.location.search);
  return params.get("fixture") === "deterministic";
}

function getRandomBasisPoints() {
  const range = MAX_BASIS_POINTS - MIN_BASIS_POINTS + 1;
  return Math.floor(Math.random() * range) + MIN_BASIS_POINTS;
}

function computeNextPriceCents(currentCents, basisPoints) {
  const rawNextCents = Math.round(
    (currentCents * (10000 + basisPoints)) / 10000,
  );
  return Math.max(MIN_PRICE_CENTS, rawNextCents);
}

function calculatePriceChange(currentCents, previousCents) {
  const changeCents = currentCents - previousCents;
  const changePercent =
    previousCents > 0 ? (changeCents / previousCents) * 100 : 0;

  let trend = "flat";
  if (changeCents > 0) {
    trend = "up";
  } else if (changeCents < 0) {
    trend = "down";
  }

  return { changeCents, changePercent, trend };
}

function formatUsdCents(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

function formatChangeCents(changeCents) {
  if (changeCents > 0) {
    return `+$${(changeCents / 100).toFixed(2)}`;
  }
  if (changeCents < 0) {
    return `-$${(Math.abs(changeCents) / 100).toFixed(2)}`;
  }
  return "$0.00";
}

function formatChangePercent(changePercent, trend) {
  if (trend === "up") {
    return `▲ +${changePercent.toFixed(2)}%`;
  }
  if (trend === "down") {
    return `▼ -${Math.abs(changePercent).toFixed(2)}%`;
  }
  return "— 0.00%";
}

function createTableCell(label, testId, text) {
  const td = document.createElement("td");
  td.setAttribute("data-label", label);
  td.setAttribute("data-testid", testId);
  if (text !== undefined) {
    td.textContent = text;
  }
  return td;
}

function renderWatchlist() {
  const tbody = document.getElementById("watchlist-body");
  if (!tbody) {
    console.error("Element with id 'watchlist-body' was not found.");
    return;
  }

  tbody.textContent = "";

  watchlistState.forEach((stock) => {
    const { changeCents, changePercent, trend } = calculatePriceChange(
      stock.priceCents,
      stock.previousPriceCents,
    );

    const row = document.createElement("tr");
    row.setAttribute("data-symbol", stock.symbol);
    row.setAttribute("data-trend", trend);
    row.setAttribute("data-testid", "watchlist-row");

    const symbolCell = createTableCell("Symbol", "stock-symbol", stock.symbol);
    const nameCell = createTableCell("Company", "stock-name", stock.name);
    const priceCell = createTableCell(
      "Price (USD)",
      "stock-price",
      formatUsdCents(stock.priceCents),
    );
    const changeCell = createTableCell(
      "Change ($)",
      "stock-change",
      formatChangeCents(changeCents),
    );
    const percentCell = createTableCell("Change (%)", "stock-change-percent");
    const badge = document.createElement("span");
    badge.className = "trend-badge";
    badge.textContent = formatChangePercent(changePercent, trend);
    percentCell.appendChild(badge);

    row.appendChild(symbolCell);
    row.appendChild(nameCell);
    row.appendChild(priceCell);
    row.appendChild(changeCell);
    row.appendChild(percentCell);

    tbody.appendChild(row);
  });
}

function refreshWatchlistPrices() {
  const deterministic = isDeterministicMode();
  const activeStep = deterministic
    ? DETERMINISTIC_STEPS[deterministicStepIndex]
    : null;

  watchlistState = watchlistState.map((stock) => {
    const basisPoints = deterministic
      ? (activeStep[stock.symbol] ?? 0)
      : getRandomBasisPoints();

    const nextPriceCents = computeNextPriceCents(stock.priceCents, basisPoints);

    return {
      symbol: stock.symbol,
      name: stock.name,
      previousPriceCents: stock.priceCents,
      priceCents: nextPriceCents,
    };
  });

  if (deterministic) {
    deterministicStepIndex =
      (deterministicStepIndex + 1) % DETERMINISTIC_STEPS.length;
  }

  renderWatchlist();
}

function initVersion() {
  const versionElement = document.getElementById("app-version");
  if (versionElement) {
    versionElement.textContent = APP_VERSION;
  } else {
    console.error("Element with id 'app-version' was not found.");
  }
}

function initApp() {
  initVersion();

  const watchlistSection = document.getElementById("watchlist-section");
  if (watchlistSection) {
    watchlistSection.setAttribute(
      "data-fixture-mode",
      isDeterministicMode() ? "deterministic" : "random",
    );
  }

  renderWatchlist();

  const refreshButton = document.getElementById("refresh-prices-btn");
  if (refreshButton) {
    refreshButton.addEventListener("click", refreshWatchlistPrices);
  } else {
    console.error("Element with id 'refresh-prices-btn' was not found.");
  }
}

initApp();

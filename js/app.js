import {
  createInitialAccountState,
  calculateTradeValue,
  executeTrade,
} from "./trading.mjs";

const APP_VERSION = "0.3.0";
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

const ERROR_MESSAGES = {
  INVALID_SYMBOL: "Please select a valid stock symbol.",
  INVALID_SIDE: "Please select BUY or SELL.",
  INVALID_QUANTITY: "Quantity must be a positive whole number.",
  INVALID_PRICE: "Current stock price is unavailable.",
  INVALID_TOTAL: "Order total exceeds supported limits.",
  INSUFFICIENT_CASH: "Insufficient cash balance for this BUY order.",
  INSUFFICIENT_HOLDINGS: "Insufficient shares held for this SELL order.",
  ACCOUNT_OVERFLOW: "Account balance or holdings limit exceeded.",
};

const USD_FORMATTER = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

let watchlistState = createInitialWatchlistState();
let deterministicStepIndex = 0;
let accountState = createInitialAccountState();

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
  return USD_FORMATTER.format(cents / 100);
}

function formatChangeCents(changeCents) {
  if (changeCents > 0) {
    return `+${formatUsdCents(changeCents)}`;
  }
  if (changeCents < 0) {
    return `-${formatUsdCents(Math.abs(changeCents))}`;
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

function getStockPriceCents(symbol) {
  const stock = watchlistState.find((item) => item.symbol === symbol);
  return stock ? stock.priceCents : NaN;
}

function renderAccountSummary() {
  const cashElement = document.getElementById("cash-balance");
  if (cashElement) {
    cashElement.textContent = formatUsdCents(accountState.cashCents);
  }

  Object.entries(accountState.holdings).forEach(([symbol, shares]) => {
    const holdingElement = document.getElementById(`holding-${symbol}`);
    if (holdingElement) {
      holdingElement.textContent = String(shares);
    }
  });
}

function renderOrderPreview() {
  const symbolSelect = document.getElementById("trade-symbol");
  const quantityInput = document.getElementById("trade-quantity");
  const currentPriceEl = document.getElementById("trade-current-price");
  const estimatedTotalEl = document.getElementById("trade-estimated-total");

  if (!symbolSelect || !quantityInput || !currentPriceEl || !estimatedTotalEl) {
    return;
  }

  const priceCents = getStockPriceCents(symbolSelect.value);
  currentPriceEl.textContent = Number.isSafeInteger(priceCents)
    ? formatUsdCents(priceCents)
    : "—";

  const quantity = quantityInput.valueAsNumber;
  if (
    Number.isSafeInteger(priceCents) &&
    Number.isSafeInteger(quantity) &&
    quantity > 0
  ) {
    const totalCents = calculateTradeValue(priceCents, quantity);
    estimatedTotalEl.textContent = Number.isSafeInteger(totalCents)
      ? formatUsdCents(totalCents)
      : "—";
  } else {
    estimatedTotalEl.textContent = "—";
  }
}

function renderTradeFeedback(type, message) {
  const feedbackEl = document.getElementById("trade-feedback");
  if (!feedbackEl) {
    return;
  }

  feedbackEl.className = `trade-feedback ${
    type === "success" ? "feedback-success" : "feedback-error"
  }`;
  feedbackEl.textContent = message;
}

function handleTradeSubmit(event) {
  event.preventDefault();

  const symbolSelect = document.getElementById("trade-symbol");
  const quantityInput = document.getElementById("trade-quantity");
  const selectedSide = document.querySelector(
    'input[name="trade-side"]:checked',
  );

  const symbol = symbolSelect ? symbolSelect.value : "";
  const side = selectedSide ? selectedSide.value : "";
  const quantity = quantityInput ? quantityInput.valueAsNumber : NaN;
  const priceCents = getStockPriceCents(symbol);

  const result = executeTrade(accountState, {
    symbol,
    side,
    quantity,
    priceCents,
  });

  if (!result.success) {
    const message = ERROR_MESSAGES[result.error] || "Unable to execute order.";
    renderTradeFeedback("error", message);
    return;
  }

  accountState = result.account;
  renderAccountSummary();
  renderOrderPreview();

  const totalText = formatUsdCents(calculateTradeValue(priceCents, quantity));
  const actionLabel = side === "BUY" ? "Bought" : "Sold";
  renderTradeFeedback(
    "success",
    `${actionLabel} ${quantity} ${symbol} at ${formatUsdCents(priceCents)} (${totalText}).`,
  );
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
  renderOrderPreview();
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
  renderAccountSummary();
  renderOrderPreview();

  const refreshButton = document.getElementById("refresh-prices-btn");
  if (refreshButton) {
    refreshButton.addEventListener("click", refreshWatchlistPrices);
  } else {
    console.error("Element with id 'refresh-prices-btn' was not found.");
  }

  const symbolSelect = document.getElementById("trade-symbol");
  const quantityInput = document.getElementById("trade-quantity");
  const tradeForm = document.getElementById("trade-form");

  if (symbolSelect) {
    symbolSelect.addEventListener("change", renderOrderPreview);
  }
  if (quantityInput) {
    quantityInput.addEventListener("input", renderOrderPreview);
  }
  if (tradeForm) {
    tradeForm.addEventListener("submit", handleTradeSubmit);
  }
}

initApp();

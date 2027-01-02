const INITIAL_CASH_CENTS = 1000000;

export function createInitialAccountState() {
  return {
    cashCents: INITIAL_CASH_CENTS,
    holdings: {
      AAPL: 0,
      NVDA: 0,
      MSFT: 0,
    },
    transactions: [],
  };
}

export function calculateTradeValue(priceCents, quantity) {
  return priceCents * quantity;
}

export function validateOrder(account, order) {
  const { symbol, side, quantity, priceCents } = order;

  if (!Object.hasOwn(account.holdings, symbol)) {
    return {
      valid: false,
      error: "INVALID_SYMBOL",
    };
  }

  if (side !== "BUY" && side !== "SELL") {
    return {
      valid: false,
      error: "INVALID_SIDE",
    };
  }

  if (!Number.isSafeInteger(quantity) || quantity <= 0) {
    return {
      valid: false,
      error: "INVALID_QUANTITY",
    };
  }

  if (!Number.isSafeInteger(priceCents) || priceCents <= 0) {
    return {
      valid: false,
      error: "INVALID_PRICE",
    };
  }

  const totalCents = calculateTradeValue(priceCents, quantity);

  if (!Number.isSafeInteger(totalCents)) {
    return {
      valid: false,
      error: "INVALID_TOTAL",
    };
  }

  if (side === "BUY" && totalCents > account.cashCents) {
    return {
      valid: false,
      error: "INSUFFICIENT_CASH",
    };
  }

  if (side === "SELL" && quantity > account.holdings[symbol]) {
    return {
      valid: false,
      error: "INSUFFICIENT_HOLDINGS",
    };
  }

  return {
    valid: true,
    totalCents,
  };
}

function createTransactionRecord(order, totalCents) {
  return {
    symbol: order.symbol,
    side: order.side,
    quantity: order.quantity,
    priceCents: order.priceCents,
    totalCents,
  };
}

export function executeTrade(account, order) {
  const validation = validateOrder(account, order);

  if (!validation.valid) {
    return {
      success: false,
      error: validation.error,
      account,
    };
  }

  const { symbol, side, quantity } = order;
  const { totalCents } = validation;

  const isBuy = side === "BUY";

  const newCashCents = isBuy
    ? account.cashCents - totalCents
    : account.cashCents + totalCents;

  const newQuantity = isBuy
    ? account.holdings[symbol] + quantity
    : account.holdings[symbol] - quantity;

  if (
    !Number.isSafeInteger(newCashCents) ||
    !Number.isSafeInteger(newQuantity)
  ) {
    return {
      success: false,
      error: "ACCOUNT_OVERFLOW",
      account,
    };
  }

  const transaction = createTransactionRecord(order, totalCents);

  const updatedAccount = {
    ...account,

    cashCents: newCashCents,

    holdings: {
      ...account.holdings,
      [symbol]: newQuantity,
    },

    transactions: [...account.transactions, transaction],
  };

  return {
    success: true,
    account: updatedAccount,
  };
}

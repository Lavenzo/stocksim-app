import test from "node:test";
import assert from "node:assert/strict";

import {
  createInitialAccountState,
  calculateTradeValue,
  validateOrder,
  executeTrade,
} from "../js/trading.mjs";

test("TC001 - Verify initial account state", () => {
  const account = createInitialAccountState();

  assert.equal(account.cashCents, 1000000);

  assert.deepEqual(account.holdings, {
    AAPL: 0,
    NVDA: 0,
    MSFT: 0,
  });

  assert.deepEqual(account.transactions, []);
});

test("TC002 - Verify independent account state", () => {
  const accountA = createInitialAccountState();
  const accountB = createInitialAccountState();

  accountA.cashCents = 500000;
  accountA.holdings.AAPL = 10;
  accountA.transactions.push({ symbol: "AAPL" });

  assert.equal(accountB.cashCents, 1000000);
  assert.equal(accountB.holdings.AAPL, 0);
  assert.deepEqual(accountB.transactions, []);
});

test("TC003 - Verify trade value calculation using integer cents", () => {
  assert.equal(calculateTradeValue(18500, 10), 185000);
  assert.equal(calculateTradeValue(18870, 5), 94350);
  assert.equal(calculateTradeValue(13000, 1), 13000);
});

// Data-driven negative test scenarios

const invalidQuantityCases = [
  {
    id: "TC004",
    description: "Reject zero quantity",
    quantity: 0,
  },
  {
    id: "TC005",
    description: "Reject negative quantity",
    quantity: -1,
  },
  {
    id: "TC006",
    description: "Reject fractional quantity",
    quantity: 1.5,
  },
  {
    id: "TC007",
    description: "Reject string quantity",
    quantity: "10",
  },
  {
    id: "TC008",
    description: "Reject empty quantity",
    quantity: "",
  },
  {
    id: "TC009",
    description: "Reject NaN quantity",
    quantity: NaN,
  },
  {
    id: "TC010",
    description: "Reject infinite quantity",
    quantity: Infinity,
  },
  {
    id: "TC011",
    description: "Reject unsafe integer quantity",
    quantity: Number.MAX_SAFE_INTEGER + 1,
  },
];

for (const testCase of invalidQuantityCases) {
  test(`${testCase.id} - ${testCase.description}`, () => {
    const account = createInitialAccountState();

    const result = validateOrder(account, {
      symbol: "AAPL",
      side: "BUY",
      quantity: testCase.quantity,
      priceCents: 18500,
    });

    assert.deepEqual(result, {
      valid: false,
      error: "INVALID_QUANTITY",
    });
  });
}

test("TC012 - Accept valid buy order", () => {
  const account = createInitialAccountState();

  const result = validateOrder(account, {
    symbol: "AAPL",
    side: "BUY",
    quantity: 10,
    priceCents: 18500,
  });

  assert.deepEqual(result, {
    valid: true,
    totalCents: 185000,
  });
});

test("TC013 - Reject buy order with insufficient cash", () => {
  const account = createInitialAccountState();

  const result = validateOrder(account, {
    symbol: "AAPL",
    side: "BUY",
    quantity: 55,
    priceCents: 18500,
  });

  assert.deepEqual(result, {
    valid: false,
    error: "INSUFFICIENT_CASH",
  });
});

test("TC014 - Reject sell order with insufficient holdings", () => {
  const account = createInitialAccountState();

  const result = validateOrder(account, {
    symbol: "AAPL",
    side: "SELL",
    quantity: 1,
    priceCents: 18500,
  });

  assert.deepEqual(result, {
    valid: false,
    error: "INSUFFICIENT_HOLDINGS",
  });
});
test("TC015 - Execute valid buy transaction", () => {
  const account = createInitialAccountState();

  const result = executeTrade(account, {
    symbol: "AAPL",
    side: "BUY",
    quantity: 10,
    priceCents: 18500,
  });

  assert.equal(result.success, true);
  assert.equal(result.account.cashCents, 815000);
  assert.equal(result.account.holdings.AAPL, 10);
  assert.equal(result.account.transactions.length, 1);
});

test("TC016 - Execute valid sell transaction", () => {
  const account = createInitialAccountState();

  account.cashCents = 815000;
  account.holdings.AAPL = 10;

  const result = executeTrade(account, {
    symbol: "AAPL",
    side: "SELL",
    quantity: 5,
    priceCents: 18870,
  });

  assert.equal(result.success, true);
  assert.equal(result.account.cashCents, 909350);
  assert.equal(result.account.holdings.AAPL, 5);
});

test("TC017 - Verify original account remains unchanged after successful trade", () => {
  const account = createInitialAccountState();
  const original = structuredClone(account);

  const result = executeTrade(account, {
    symbol: "AAPL",
    side: "BUY",
    quantity: 10,
    priceCents: 18500,
  });

  assert.equal(result.success, true);

  assert.deepEqual(account, original);

  assert.notEqual(result.account, account);
  assert.notEqual(result.account.holdings, account.holdings);
  assert.notEqual(result.account.transactions, account.transactions);
});

test("TC018 - Verify account remains unchanged after rejected buy", () => {
  const account = createInitialAccountState();
  const original = structuredClone(account);

  const result = executeTrade(account, {
    symbol: "AAPL",
    side: "BUY",
    quantity: 55,
    priceCents: 18500,
  });

  assert.equal(result.success, false);
  assert.equal(result.error, "INSUFFICIENT_CASH");

  assert.equal(result.account, account);
  assert.deepEqual(result.account, original);
});

test("TC019 - Verify account remains unchanged after rejected sell", () => {
  const account = createInitialAccountState();
  const original = structuredClone(account);

  const result = executeTrade(account, {
    symbol: "AAPL",
    side: "SELL",
    quantity: 1,
    priceCents: 18500,
  });

  assert.equal(result.success, false);
  assert.equal(result.error, "INSUFFICIENT_HOLDINGS");

  assert.equal(result.account, account);
  assert.deepEqual(result.account, original);
});

test("TC020 - Verify transaction record accuracy", () => {
  const account = createInitialAccountState();

  const result = executeTrade(account, {
    symbol: "NVDA",
    side: "BUY",
    quantity: 5,
    priceCents: 13000,
  });

  assert.equal(result.success, true);

  assert.deepEqual(result.account.transactions, [
    {
      symbol: "NVDA",
      side: "BUY",
      quantity: 5,
      priceCents: 13000,
      totalCents: 65000,
    },
  ]);
});

test("TC021 - Verify sequential trades using updated prices", () => {
  const account = createInitialAccountState();

  const buy = executeTrade(account, {
    symbol: "AAPL",
    side: "BUY",
    quantity: 10,
    priceCents: 18500,
  });

  assert.equal(buy.success, true);

  const sell = executeTrade(buy.account, {
    symbol: "AAPL",
    side: "SELL",
    quantity: 5,
    priceCents: 18870,
  });

  assert.equal(sell.success, true);
  assert.equal(sell.account.cashCents, 909350);
  assert.equal(sell.account.holdings.AAPL, 5);
  assert.equal(sell.account.transactions.length, 2);

  assert.equal(sell.account.transactions[0].priceCents, 18500);

  assert.equal(sell.account.transactions[1].priceCents, 18870);
});

test("TC022 - Verify independent stock holdings", () => {
  const account = createInitialAccountState();

  const first = executeTrade(account, {
    symbol: "AAPL",
    side: "BUY",
    quantity: 10,
    priceCents: 18500,
  });

  assert.equal(first.success, true);

  const second = executeTrade(first.account, {
    symbol: "NVDA",
    side: "BUY",
    quantity: 5,
    priceCents: 13000,
  });

  assert.equal(second.success, true);

  assert.deepEqual(second.account.holdings, {
    AAPL: 10,
    NVDA: 5,
    MSFT: 0,
  });

  assert.equal(second.account.cashCents, 750000);
});

function createOrder(overrides = {}) {
  return {
    symbol: "AAPL",
    side: "BUY",
    quantity: 10,
    priceCents: 18500,
    ...overrides,
  };
}
test("TC023 - Buy using exact available cash", () => {
  const account = createInitialAccountState();
  const result = executeTrade(
    account,
    createOrder({
      symbol: "NVDA",
      quantity: 100,
      priceCents: 10000,
    }),
  );
  assert.equal(result.success, true);
  assert.equal(result.account.cashCents, 0);
  assert.equal(result.account.holdings.NVDA, 100);
  assert.equal(result.account.transactions.length, 1);
});

test("TC024 - Sell entire stock holding", () => {
  const account = createInitialAccountState();
  const buy = executeTrade(account, createOrder());
  assert.equal(buy.success, true);
  const sell = executeTrade(
    buy.account,
    createOrder({
      side: "SELL",
    }),
  );
  assert.equal(sell.success, true);
  assert.equal(sell.account.cashCents, 1000000);
  assert.equal(sell.account.holdings.AAPL, 0);
  assert.equal(sell.account.transactions.length, 2);
});
const invalidOrderCases = [
  {
    id: "TC025",
    description: "Reject unsupported stock symbol",
    overrides: { symbol: "TSLA" },
    expectedError: "INVALID_SYMBOL",
  },
  {
    id: "TC026",
    description: "Reject invalid transaction side",
    overrides: { side: "HOLD" },
    expectedError: "INVALID_SIDE",
  },
  {
    id: "TC027",
    description: "Reject zero stock price",
    overrides: { priceCents: 0 },
    expectedError: "INVALID_PRICE",
  },
  {
    id: "TC028",
    description: "Reject negative stock price",
    overrides: { priceCents: -100 },
    expectedError: "INVALID_PRICE",
  },
  {
    id: "TC029",
    description: "Reject fractional stock price in cents",
    overrides: { priceCents: 18500.5 },
    expectedError: "INVALID_PRICE",
  },
  {
    id: "TC030",
    description: "Reject transaction value overflow",
    overrides: {
      priceCents: Number.MAX_SAFE_INTEGER,
      quantity: 2,
    },
    expectedError: "INVALID_TOTAL",
  },
];

for (const testCase of invalidOrderCases) {
  test(`${testCase.id} - ${testCase.description}`, () => {
    const account = createInitialAccountState();
    const original = structuredClone(account);

    const result = executeTrade(account, createOrder(testCase.overrides));

    assert.equal(result.success, false);
    assert.equal(result.error, testCase.expectedError);

    assert.equal(result.account, account);
    assert.deepEqual(result.account, original);
  });
}
test("TC031 - Reject cash balance overflow", () => {
  const account = createInitialAccountState();
  account.cashCents = Number.MAX_SAFE_INTEGER;
  account.holdings.AAPL = 1;
  const original = structuredClone(account);
  const result = executeTrade(
    account,
    createOrder({
      side: "SELL",
      quantity: 1,
    }),
  );
  assert.equal(result.success, false);
  assert.equal(result.error, "ACCOUNT_OVERFLOW");
  assert.deepEqual(result.account, original);
});

test("TC032 - Reject holdings quantity overflow", () => {
  const account = createInitialAccountState();
  account.holdings.AAPL = Number.MAX_SAFE_INTEGER;
  const original = structuredClone(account);
  const result = executeTrade(
    account,
    createOrder({
      quantity: 1,
    }),
  );
  assert.equal(result.success, false);
  assert.equal(result.error, "ACCOUNT_OVERFLOW");
  assert.deepEqual(result.account, original);
});

test("TC033 - Reject invalid quantity without changing existing account", () => {
  const account = createInitialAccountState();
  const buy = executeTrade(account, createOrder());
  assert.equal(buy.success, true);
  const original = structuredClone(buy.account);
  const result = executeTrade(
    buy.account,
    createOrder({
      quantity: 1.5,
    }),
  );
  assert.equal(result.success, false);
  assert.equal(result.error, "INVALID_QUANTITY");
  assert.equal(result.account, buy.account);
  assert.deepEqual(result.account, original);
  assert.deepEqual(buy.account, original);
});

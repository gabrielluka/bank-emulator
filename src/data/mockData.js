// Demo credentials – hardcoded, NOT real authentication
export const DEMO_CREDENTIALS = {
  username: "demo_user",
  password: "demo_pass",
};

// Mock account data
export const ACCOUNT = {
  holder: "Demo User",
  number: "•••• •••• •••• 4829",
  balance: 5240.0,
  type: "Checking Account",
};

// Mock transaction list
export const TRANSACTIONS = [
  {
    id: 1,
    description: "Salary Deposit",
    amount: 2000.0,
    type: "credit",
    date: "2026-03-15",
    category: "Income",
  },
  {
    id: 2,
    description: "Grocery Store",
    amount: -54.2,
    type: "debit",
    date: "2026-03-14",
    category: "Groceries",
  },
  {
    id: 3,
    description: "Netflix Subscription",
    amount: -29.9,
    type: "debit",
    date: "2026-03-13",
    category: "Entertainment",
  },
  {
    id: 4,
    description: "Electric Bill",
    amount: -112.47,
    type: "debit",
    date: "2026-03-10",
    category: "Utilities",
  },
  {
    id: 5,
    description: "Freelance Payment",
    amount: 750.0,
    type: "credit",
    date: "2026-03-08",
    category: "Income",
  },
  {
    id: 6,
    description: "Coffee Shop",
    amount: -6.5,
    type: "debit",
    date: "2026-03-07",
    category: "Food & Drink",
  },
  {
    id: 7,
    description: "Gas Station",
    amount: -45.0,
    type: "debit",
    date: "2026-03-05",
    category: "Transport",
  },
  {
    id: 8,
    description: "Refund – Online Store",
    amount: 32.99,
    type: "credit",
    date: "2026-03-03",
    category: "Shopping",
  },
];

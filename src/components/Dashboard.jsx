import { ACCOUNT, TRANSACTIONS } from "../data/mockData";
import SecurityAwareness from "./SecurityAwareness";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Math.abs(amount));

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export default function Dashboard({ onLogout }) {
  const income = TRANSACTIONS.filter((t) => t.type === "credit").reduce(
    (sum, t) => sum + t.amount,
    0,
  );
  const expenses = TRANSACTIONS.filter((t) => t.type === "debit").reduce(
    (sum, t) => sum + Math.abs(t.amount),
    0,
  );

  return (
    <div className="dashboard">
      {/* Top bar */}
      <header className="topbar">
        <div className="topbar-left">
          <span className="topbar-logo">S</span>
          <span className="topbar-title">SimuBank</span>
        </div>
        <div className="topbar-right">
          <span className="topbar-user">Hello, {ACCOUNT.holder}</span>
          <button className="logout-btn" onClick={onLogout}>
            Log Out
          </button>
        </div>
      </header>

      <main className="dashboard-content">
        {/* Balance card */}
        <section className="balance-card">
          <div className="balance-info">
            <p className="balance-label">{ACCOUNT.type}</p>
            <h2 className="balance-amount">{formatCurrency(ACCOUNT.balance)}</h2>
            <p className="balance-account">{ACCOUNT.number}</p>
          </div>
          <div className="balance-stats">
            <div className="stat stat-income">
              <span className="stat-label">Income</span>
              <span className="stat-value">+{formatCurrency(income)}</span>
            </div>
            <div className="stat stat-expense">
              <span className="stat-label">Expenses</span>
              <span className="stat-value">-{formatCurrency(expenses)}</span>
            </div>
          </div>
        </section>

        {/* Transactions */}
        <section className="transactions-card">
          <h3 className="section-title">Recent Transactions</h3>
          <ul className="transaction-list">
            {TRANSACTIONS.map((tx) => (
              <li key={tx.id} className="transaction-item">
                <div className="tx-left">
                  <span
                    className={`tx-icon ${tx.type === "credit" ? "tx-credit" : "tx-debit"}`}
                  >
                    {tx.type === "credit" ? "\u2191" : "\u2193"}
                  </span>
                  <div>
                    <p className="tx-desc">{tx.description}</p>
                    <p className="tx-meta">
                      {tx.category} &middot; {formatDate(tx.date)}
                    </p>
                  </div>
                </div>
                <span
                  className={`tx-amount ${tx.type === "credit" ? "tx-credit" : "tx-debit"}`}
                >
                  {tx.type === "credit" ? "+" : "-"}
                  {formatCurrency(tx.amount)}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Security Awareness */}
        <SecurityAwareness />
      </main>
    </div>
  );
}

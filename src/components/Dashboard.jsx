import { ACCOUNT } from "../data/mockData";
import SecurityAwareness from "./SecurityAwareness";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Math.abs(amount));

export default function Dashboard({ onLogout }) {
  return (
    <div className="dashboard">
      {/* Barra superior */}
      <header className="topbar">
        <div className="topbar-left">
          <span className="topbar-logo">M</span>
          <span className="topbar-title">ManuBank</span>
        </div>
        <div className="topbar-right">
          <span className="topbar-user">Olá, {ACCOUNT.holder}</span>
          <button className="logout-btn" onClick={onLogout}>
            Sair
          </button>
        </div>
      </header>

      <main className="dashboard-content">
        {/* Cartão de saldo */}
        <section className="balance-card">
          <div className="balance-info">
            <p className="balance-label">{ACCOUNT.type}</p>
            <h2 className="balance-amount">{formatCurrency(ACCOUNT.balance)}</h2>
            <p className="balance-account">{ACCOUNT.number}</p>
          </div>
        </section>

        {/* Conscientização de Segurança */}
        <SecurityAwareness />
      </main>
    </div>
  );
}

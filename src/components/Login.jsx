import { useState } from "react";
import { DEMO_CREDENTIALS } from "../data/mockData";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [shaking, setShaking] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // Validar campos vazios
    if (!username.trim() || !password.trim()) {
      triggerError("Por favor, preencha ambos os campos.");
      return;
    }

    // Verificar credenciais
    if (
      username === DEMO_CREDENTIALS.username &&
      password === DEMO_CREDENTIALS.password
    ) {
      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("loginTime", new Date().toISOString());
      onLogin();
    } else {
      triggerError("Usuário ou senha inválidos. Tente manu / manu123");
    }
  };

  const triggerError = (msg) => {
    setError(msg);
    setShaking(true);
    setTimeout(() => setShaking(false), 500);
  };

  return (
    <div className="login-page">
      <div className={`login-card ${shaking ? "shake" : ""}`}>
        <div className="login-header">
          <div className="login-logo">M</div>
          <h1>ManuBank</h1>
          <p className="login-subtitle">Simulador Bancário Educacional</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Usuário</label>
            <input
              id="username"
              type="text"
              placeholder="Digite o usuário"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="off"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Senha</label>
            <input
              id="password"
              type="password"
              placeholder="Digite a senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="off"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-btn">
            Entrar
          </button>
        </form>

        <div className="login-hint">
          <strong>Credenciais:</strong> manu / manu123
        </div>
      </div>
    </div>
  );
}

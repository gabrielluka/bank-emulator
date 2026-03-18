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

    // Validate empty fields
    if (!username.trim() || !password.trim()) {
      triggerError("Please fill in both fields.");
      return;
    }

    // Check credentials
    if (
      username === DEMO_CREDENTIALS.username &&
      password === DEMO_CREDENTIALS.password
    ) {
      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("loginTime", new Date().toISOString());
      onLogin();
    } else {
      triggerError("Invalid username or password. Try demo_user / demo_pass");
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
          <div className="login-logo">S</div>
          <h1>SimuBank</h1>
          <p className="login-subtitle">Educational Banking Simulator</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="off"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="off"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-btn">
            Log In
          </button>
        </form>

        <div className="login-hint">
          <strong>Demo credentials:</strong> demo_user / demo_pass
        </div>
      </div>
    </div>
  );
}

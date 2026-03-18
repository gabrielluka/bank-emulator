export default function SecurityAwareness() {
  return (
    <section className="security-card">
      <h3 className="section-title">
        <span className="shield-icon">&#128274;</span> Security Awareness
      </h3>

      <div className="security-grid">
        <div className="security-item">
          <h4>This Is a Simulation</h4>
          <p>
            SimuBank is a fictional, educational app. No real money is involved,
            and no actual banking operations occur. It exists solely to
            demonstrate how login flows and dashboards work in web applications.
          </p>
        </div>

        <div className="security-item">
          <h4>Protect Your Credentials</h4>
          <p>
            Never enter your real banking username or password into any app or
            website you don't fully trust. Legitimate banks will never ask for
            your password via email, chat, or third-party sites.
          </p>
        </div>

        <div className="security-item">
          <h4>How Authentication Works</h4>
          <p>
            Real apps send your credentials to a secure server that verifies
            them against hashed records. This demo uses simple client-side
            comparison for illustration&mdash;real systems are far more complex
            and secure (HTTPS, hashing, tokens, MFA).
          </p>
        </div>
      </div>
    </section>
  );
}

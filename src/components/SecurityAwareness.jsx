export default function SecurityAwareness() {
  return (
    <section className="security-card">
      <h3 className="section-title">
        <span className="shield-icon">&#128274;</span> Conscientização de
        Segurança
      </h3>

      <div className="security-grid">
        <div className="security-item">
          <h4>Isto É uma Simulação</h4>
          <p>
            ManuBank é um aplicativo fictício e educacional. Nenhum dinheiro real
            está envolvido e nenhuma operação bancária real ocorre. Ele existe
            apenas para demonstrar como fluxos de login e painéis funcionam em
            aplicações web.
          </p>
        </div>

        <div className="security-item">
          <h4>Proteja Suas Credenciais</h4>
          <p>
            Nunca insira seu usuário ou senha bancários reais em qualquer
            aplicativo ou site em que você não confia totalmente. Bancos
            legítimos nunca pedem sua senha por e-mail, chat ou sites de
            terceiros.
          </p>
        </div>

        <div className="security-item">
          <h4>Como a Autenticação Funciona</h4>
          <p>
            Aplicativos reais enviam suas credenciais para um servidor seguro que
            as verifica contra registros com hash. Esta demonstração usa
            comparação simples no lado do cliente para fins
            ilustrativos&mdash;sistemas reais são muito mais complexos e seguros
            (HTTPS, hashing, tokens, MFA).
          </p>
        </div>
      </div>
    </section>
  );
}

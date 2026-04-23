function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div style={{ display:'flex', alignItems:'center', gap: 12 }}>
            <BrandMark width={40} height={28} />
            <span style={{ fontFamily:'var(--font-display)', fontWeight: 500, fontSize: 22, letterSpacing:'-0.01em' }}>TechFX</span>
          </div>
          <p style={{ fontSize: 14, color:'var(--ink-2)', lineHeight: 1.6, margin: 0 }}>
            Recebimentos internacionais para PJs e freelancers brasileiros.
            IOF zero, taxa única de 0,5% e sem spreads ocultos.
          </p>
          <a className="btn btn-mint" style={{ alignSelf:'flex-start' }} href="https://www.techfx.com.br/?utm_source=material&utm_medium=techfx&utm_campaign=ir2026&utm_content=guia" target="_blank" rel="noreferrer">
            <Icon name="arrow-right" /> Cadastre-se na TechFX
          </a>
        </div>

        <div>
          <h5>Guia IR 2026</h5>
          <ul>
            <li><a href="#overview">Visão geral</a></li>
            <li><a href="#transfers">Pró-labore vs Lucros</a></li>
            <li><a href="#simulator">Simulador</a></li>
            <li><a href="#steps">Passo a passo</a></li>
          </ul>
        </div>
        <div>
          <h5>Mais do guia</h5>
          <ul>
            <li><a href="#abroad">Conta no exterior</a></li>
            <li><a href="#faq">Dúvidas comuns</a></li>
            <li><a href="#best">Boas práticas</a></li>
            <li><a href="#strategy">Estratégia</a></li>
          </ul>
        </div>
        <div>
          <h5>Links úteis</h5>
          <ul>
            <li><a href="https://www.gov.br/receitafederal" target="_blank" rel="noreferrer">Receita Federal</a></li>
            <li><a href="https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda" target="_blank" rel="noreferrer">Programa IRPF</a></li>
            <li><a href="https://www.techfx.com.br" target="_blank" rel="noreferrer">techfx.com.br</a></li>
            <li><a href="#">Lei nº 15.270/2025</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-sub">
        <div>© 2026 TechFX · Guia interativo para ano-base 2025</div>
        <div className="footer-disclaimer">
          Este material tem caráter informativo e não constitui aconselhamento tributário, contábil ou jurídico.
          Consulte sempre um profissional habilitado antes de tomar decisões.
        </div>
      </div>
    </footer>
  );
}

window.Footer = Footer;

// Strategy summary card
function Strategy() {
  return (
    <section className="sec sec-narrow" id="strategy">
      <Reveal className="strat">
        <span className="chip chip-mint" style={{ position:'relative' }}><Icon name="sparkles" /> Resumo estratégico</span>
        <h3>A estrutura <em>inteligente</em><br/>para quem fatura do exterior.</h3>
        <p>
          Combine PJ bem enquadrada, pró-labore coerente e distribuição de lucros
          para reduzir legalmente sua carga tributária — sem surpresas com o fisco.
        </p>

        <div className="strat-pair">
          <div className="sc a">
            <span className="tag">Trabalho</span>
            <h4>Pró-labore coerente</h4>
            <p>Defina um valor condizente com sua atividade. Mantém o Fator R ativo, garante INSS como segurado e atende à obrigação legal de pró-labore mínimo para sócio que trabalha.</p>
            <span className="plus">+</span>
          </div>
          <div className="sc b">
            <span className="tag">Lucro</span>
            <h4>Distribuição de lucros</h4>
            <p>Com lucro contábil comprovado, o excedente é distribuído como dividendos — isento de IR e INSS no ano-base 2025. A partir de 2026, atenção ao IRRF de 10% para distribuições mensais acima de R$ 50 mil.</p>
            <span className="plus">= tributação otimizada, com segurança jurídica</span>
          </div>
        </div>

        <div style={{ marginTop: 48, display:'flex', gap: 14, justifyContent:'center', flexWrap:'wrap', position:'relative' }}>
          <a className="btn btn-mint" href="https://www.techfx.com.br/?utm_source=material&utm_medium=techfx&utm_campaign=ir2026&utm_content=guia" target="_blank" rel="noreferrer">
            <Icon name="rocket" /> Começar a receber com TechFX
          </a>
        </div>

        <div style={{ marginTop: 40, fontSize: 12, color: 'var(--ink-3)', position:'relative' }}>
          Este guia é informativo e não substitui consulta com contador especializado.
        </div>
      </Reveal>
    </section>
  );
}

window.Strategy = Strategy;

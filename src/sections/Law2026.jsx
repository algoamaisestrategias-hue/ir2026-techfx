// Law 2026 — Lei 15.270/2025 alert card
function Law2026() {
  return (
    <section className="sec sec-narrow" id="law">
      <Reveal className="law">
        <div className="law-grid">
          <div>
            <span className="law-tag"><Icon name="alert-triangle" /> Atenção · Mudança estrutural</span>
            <h3>
              Lei <span className="mono mint-ink">15.270/2025</span><br/>
              chega com regras novas a partir de <span className="mono mint-ink">2026</span>.
            </h3>
            <p className="lead" style={{ color: 'var(--ink-2)', maxWidth: 560, fontSize: 15 }}>
              A nova lei foi sancionada em 26/11/2025 e entra em vigor em 01/01/2026. Ela <b>não afeta</b> a declaração que você entrega até maio de 2026 (ano-base 2025 segue pelas regras antigas) — mas já precisa entrar no seu <b>planejamento</b> para os próximos anos.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 24 }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <span style={{ fontFamily: 'Space Grotesk, monospace', fontSize: 11, color: 'var(--mint)', letterSpacing: '0.1em', padding: '3px 8px', border: '1px solid rgba(18,233,153,0.3)', borderRadius: 6, flex: 'none' }}>01</span>
                <div style={{ fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.6 }}>
                  <b style={{ color: '#F7C07A' }}>IRRF de 10% sobre dividendos altos</b> — quando a distribuição mensal de uma mesma empresa para uma mesma pessoa física ultrapassar <b>R$ 50.000/mês</b>, incide IRRF de 10% sobre o <b>valor total</b> pago no mês — não apenas sobre o excedente.
                </div>
              </div>
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <span style={{ fontFamily: 'Space Grotesk, monospace', fontSize: 11, color: 'var(--mint)', letterSpacing: '0.1em', padding: '3px 8px', border: '1px solid rgba(18,233,153,0.3)', borderRadius: 6, flex: 'none' }}>02</span>
                <div style={{ fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.6 }}>
                  <b style={{ color: '#fff' }}>Isenção de IRPF até R$ 5.000/mês</b> — rendas mensais até R$ 5 mil ficam isentas, com redução decrescente até R$ 7.350. Acima disso, a tabela normal volta a valer.
                </div>
              </div>
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <span style={{ fontFamily: 'Space Grotesk, monospace', fontSize: 11, color: 'var(--mint)', letterSpacing: '0.1em', padding: '3px 8px', border: '1px solid rgba(18,233,153,0.3)', borderRadius: 6, flex: 'none' }}>03</span>
                <div style={{ fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.6 }}>
                  <b style={{ color: '#fff' }}>Regra de transição</b> — lucros apurados até 31/12/2025 cuja distribuição seja aprovada em ato societário até essa data permanecem isentos mesmo se pagos entre 2026 e 2028.
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
              <span className="chip chip-mint"><Icon name="calendar-check" /> Declaração 2026 · AINDA isenta</span>
              <span className="chip chip-warn"><Icon name="calendar-clock" /> A partir de 2026 · nova regra</span>
            </div>
          </div>

          <div className="law-sim">
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#F7C07A', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
              <span>Simulação mensal</span>
              <span>Pós-Lei 15.270</span>
            </div>
            <div className="line">
              <span>Lucros distribuídos no mês</span><span className="v">R$ 70.000,00</span>
            </div>
            <div className="line">
              <span>IRRF 10% sobre o total <span style={{ color: 'var(--ink-3)', fontSize: 11 }}>(ultrapassou R$ 50 mil)</span></span>
              <span className="v hit">R$ 7.000,00</span>
            </div>
            <div className="line">
              <span style={{ color: '#fff', fontWeight: 500 }}>Líquido recebido</span>
              <span className="v mono" style={{ fontSize: 18, color: 'var(--mint)' }}>R$ 63.000,00</span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

window.Law2026 = Law2026;

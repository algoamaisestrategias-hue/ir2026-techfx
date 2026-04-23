// Transfers — Pró-labore vs Dividendos with selector
function Transfers() {
  const [sel, setSel] = React.useState('both');

  return (
    <section className="sec" id="transfers">
      <SectionHead
        num="02"
        eyebrow="Formas de transferência"
        title="Pró-labore ou distribuição de lucros?"
        desc="Duas formas principais de levar o dinheiro da sua PJ para você, pessoa física. Cada uma tem regras, obrigações e um papel estratégico diferente."
      />

      <Reveal className="tsel" style={{ display: 'inline-flex' }}>
        <button className={sel === 'both' ? 'on' : ''} onClick={() => setSel('both')}>Comparar</button>
        <button className={sel === 'labor' ? 'on' : ''} onClick={() => setSel('labor')}>Pró-labore</button>
        <button className={sel === 'dividend' ? 'on' : ''} onClick={() => setSel('dividend')}>Distribuição de lucros</button>
      </Reveal>

      <div className={`tgrid ${sel !== 'both' ? 'tgrid-single' : ''}`}>
        {(sel === 'both' || sel === 'labor') && (
          <Reveal className="tcard labor">
            <div className="tc-head">
              <div>
                <span className="eyebrow-sm" style={{ color: '#D5C3F1' }}>01 · Remuneração pelo trabalho</span>
                <h3 style={{ marginTop: 8 }}>Pró-labore</h3>
                <div className="tc-sub">Funciona como o salário dos sócios — e é tributado como tal.</div>
              </div>
              <div className="tc-ico"><Icon name="briefcase" /></div>
            </div>

            <div className="tc-stats">
              <div className="stat">
                <div className="k">IRRF</div>
                <div className="v">tabela<br/>progressiva</div>
              </div>
              <div className="stat">
                <div className="k">INSS</div>
                <div className="v">11%</div>
                <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 4 }}>limitado ao teto</div>
              </div>
            </div>

            <ul className="tlist">
              <li>Incidência de IR na fonte pela tabela progressiva mensal quando aplicável.</li>
              <li>INSS de 11% sobre o valor, descontado em folha — até o teto do RGPS.</li>
              <li>Para sócio que efetivamente trabalha na empresa, o pró-labore mínimo de <b>1 salário mínimo</b> é obrigação legal, não recomendação (Lei 8.212/91).</li>
              <li>Declarado em <b>Rendimentos Tributáveis Recebidos de Pessoa Jurídica</b>.</li>
              <li>O INSS pago pode ser utilizado para <b>dedução</b> na sua PF.</li>
              <li><b>Estratégia:</b> defina um valor coerente com o trabalho — nem zero, nem excessivo.</li>
            </ul>
          </Reveal>
        )}

        {(sel === 'both' || sel === 'dividend') && (
          <Reveal delay={1} className="tcard dividend">
            <div className="tc-head">
              <div>
                <span className="eyebrow-sm mint-ink">02 · Repasse do lucro da PJ</span>
                <h3 style={{ marginTop: 8 }}>Distribuição<br/>de lucros</h3>
                <div className="tc-sub">Dividendos pagos aos sócios a partir do lucro contábil comprovado.</div>
              </div>
              <div className="tc-ico"><Icon name="trending-up" /></div>
            </div>

            <div className="tc-stats">
              <div className="stat">
                <div className="k">IR na PF</div>
                <div className="v">0%</div>
                <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 4 }}>ano-base 2025 (hoje)</div>
              </div>
              <div className="stat">
                <div className="k">INSS</div>
                <div className="v">0%</div>
                <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 4 }}>não incide</div>
              </div>
            </div>

            <ul className="tlist">
              <li><b>Isentos</b> de IR na pessoa física no ano-base 2025 (art. 10 da Lei 9.249/95).</li>
              <li>Declarados em <b>Rendimentos Isentos e Não Tributáveis · código 09</b> (Lucros e Dividendos), com CNPJ da empresa e valor.</li>
              <li>A empresa precisa ter <b>lucro contábil comprovado</b> — distribuir mais que o lucrado vira rendimento tributável e pode responsabilizar sócios e administradores.</li>
              <li>Empresas do Simples e Lucro Presumido sem ECD só distribuem isento até o lucro presumido líquido dos tributos — para distribuir mais, é preciso contabilidade completa.</li>
              <li>Sócio que só retira lucros sem pró-labore, trabalhando na empresa, expõe a PJ a autuação por <b>pró-labore disfarçado</b>.</li>
              <li><span className="chip chip-warn" style={{ marginTop: 4 }}><Icon name="alert-triangle"/> A partir de 2026 — atenção à Lei 15.270/2025 abaixo</span></li>
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}

window.Transfers = Transfers;

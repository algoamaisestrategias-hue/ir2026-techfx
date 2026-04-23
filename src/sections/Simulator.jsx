// Simulator — live calculator: faturamento → tax → pró-labore → lucros
function Simulator() {
  const [receita, setReceita] = React.useState(240000);   // annual BRL faturamento
  const [regime, setRegime] = React.useState('simples6'); // tax regime
  const [prolaborePct, setProlaborePct] = React.useState(30); // % of faturamento líquido

  // Tax rate lookup
  const REGIMES = {
    simples6:  { label: 'Simples · Anexo III 6%',    rate: 0.06,  note: 'Fator R ≥ 28% (serviços intelectuais)' },
    simples155:{ label: 'Simples · Anexo V 15,5%',   rate: 0.155, note: 'Sem fator R — atividades intensivas em capital' },
    presumido: { label: 'Lucro Presumido ~13,3%',    rate: 0.1333,note: 'IRPJ + CSLL + PIS + COFINS + ISS estimado' },
    real:      { label: 'Lucro Real (variável)',     rate: 0.18,  note: 'Cenário médio estimado' },
  };

  const regimeData = REGIMES[regime];
  const impostoEmpresa = receita * regimeData.rate;
  const liquidoEmpresa = receita - impostoEmpresa;
  const prolabore = liquidoEmpresa * (prolaborePct / 100);
  const lucros = liquidoEmpresa - prolabore;

  // IRRF on prolabore (simplified progressive table — monthly basis)
  const prolaboreMensal = prolabore / 12;
  const inssMensal = Math.min(prolaboreMensal * 0.11, 908.85); // rough teto
  const baseIR = prolaboreMensal - inssMensal;
  let irFaixa = 0;
  if (baseIR > 4664.68)      irFaixa = baseIR * 0.275 - 908.73;
  else if (baseIR > 3751.05) irFaixa = baseIR * 0.225 - 675.49;
  else if (baseIR > 2826.65) irFaixa = baseIR * 0.15  - 394.16;
  else if (baseIR > 2428.80) irFaixa = baseIR * 0.075 - 182.16;
  else                       irFaixa = 0;
  const irAnual = Math.max(0, irFaixa * 12);
  const inssAnual = inssMensal * 12;

  const liquidoBolso = prolabore - irAnual - inssAnual + lucros;
  const cargaTotal = impostoEmpresa + irAnual + inssAnual;
  const cargaPct = (cargaTotal / receita) * 100;

  // Bar segments as percentages of receita
  const pctTaxa    = (impostoEmpresa / receita) * 100;
  const pctInssIr  = ((irAnual + inssAnual) / receita) * 100;
  const pctProlab  = ((prolabore - irAnual - inssAnual) / receita) * 100;
  const pctLucro   = (lucros / receita) * 100;

  // Max faturamento for slider (Simples limit is 4.8M)
  const MAX_REC = 4800000;

  return (
    <section className="sec" id="simulator">
      <SectionHead
        num="03"
        eyebrow="Simulador · Ao vivo"
        title="Veja o impacto real dos seus números"
        desc="Ajuste o faturamento anual, o regime tributário e o split entre pró-labore e lucros. Os cálculos se atualizam em tempo real — é uma estimativa para planejamento, não substitui contador."
      />

      <Reveal className="sim-grid">
        {/* INPUTS */}
        <div className="sim-input">
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 28 }}>
            <span className="eyebrow-sm">Parâmetros</span>
            <span className="chip chip-mint"><Icon name="zap"/> Cálculo em tempo real</span>
          </div>

          <div className="sim-field">
            <label>Faturamento anual da PJ</label>
            <div className="value-ctrl">
              <span className="prefix">R$</span>
              <input
                className="num-input"
                type="text"
                value={formatBRL(receita)}
                onChange={(e) => {
                  const raw = e.target.value.replace(/\D/g, '');
                  setReceita(Math.min(MAX_REC, Number(raw) || 0));
                }}
              />
              <span className="sfx">/ ano</span>
            </div>
            <div className="slider" style={{ marginTop: 18 }}>
              <div className="track" style={{ width: (receita / MAX_REC) * 100 + '%' }}></div>
              <div className="thumb" style={{ left: (receita / MAX_REC) * 100 + '%' }}></div>
              <input
                type="range" min="60000" max={MAX_REC} step="1000"
                value={receita}
                onChange={(e) => setReceita(Number(e.target.value))}
              />
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', marginTop: 10, fontSize: 11, color:'var(--ink-3)' }}>
              <span>R$ 60 mil</span><span>R$ 4,8 mi (teto Simples)</span>
            </div>
          </div>

          <div className="sim-field">
            <label>Regime tributário</label>
            <div className="regime-sel">
              {Object.entries(REGIMES).map(([k, v]) => (
                <button key={k} className={regime === k ? 'on' : ''} onClick={() => setRegime(k)}>
                  {v.label}
                </button>
              ))}
            </div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 10, lineHeight: 1.5 }}>
              {regimeData.note}
            </div>
          </div>

          <div className="sim-field">
            <label>Pró-labore · {prolaborePct}% do líquido</label>
            <div className="slider" style={{ marginTop: 8 }}>
              <div className="track" style={{ width: prolaborePct + '%' }}></div>
              <div className="thumb" style={{ left: prolaborePct + '%' }}></div>
              <input
                type="range" min="0" max="100" step="5"
                value={prolaborePct}
                onChange={(e) => setProlaborePct(Number(e.target.value))}
              />
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', marginTop: 10, fontSize: 11, color:'var(--ink-3)' }}>
              <span>0% (só lucros)</span><span>100% (só pró-labore)</span>
            </div>
          </div>

          <div style={{
            marginTop: 20, padding: 16, borderRadius: 14,
            background: 'rgba(18,233,153,0.06)', border: '1px solid rgba(18,233,153,0.2)',
            fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.55
          }}>
            <Icon name="info" /> Dica: pró-labore <b>mínimo coerente</b> (~28% do faturamento nos serviços
            intelectuais) geralmente ativa o fator R e reduz a alíquota para o Anexo III.
          </div>
        </div>

        {/* OUTPUT */}
        <div className="sim-out">
          <div className="sim-out-head">
            <span className="lbl">Resultado anual estimado</span>
            <span className="live"><span className="pulse"></span> ATUALIZANDO</span>
          </div>

          <div className="sim-hero-num">
            <div className="v">
              <span className="sup">R$</span>
              {formatBRL(liquidoBolso)}
            </div>
            <div className="k">Líquido no seu bolso · após todos os impostos</div>
          </div>

          <div className="sim-bar">
            <div className="sg taxa" style={{ width: pctTaxa + '%' }}>
              <span className="lbl">{pctTaxa.toFixed(1)}%</span>
            </div>
            <div className="sg prolab" style={{ width: (pctProlab + pctInssIr) + '%' }}>
              <span className="lbl">Pró-labore</span>
            </div>
            <div className="sg lucro" style={{ width: pctLucro + '%' }}>
              <span className="lbl">{pctLucro.toFixed(1)}% Lucros</span>
            </div>
          </div>

          <div className="sim-rows">
            <div className="sim-row tax">
              <span className="sw"></span>
              <div className="main">
                <div className="k">Impostos da PJ · {regimeData.label.split('·')[1] || regimeData.label}</div>
                <div className="s">{(regimeData.rate * 100).toFixed(1)}% sobre o faturamento</div>
              </div>
              <div>
                <div className="v">R$ {formatBRL(impostoEmpresa)}</div>
                <div className="pct">−{(regimeData.rate * 100).toFixed(1)}%</div>
              </div>
            </div>

            <div className="sim-row prolab">
              <span className="sw"></span>
              <div className="main">
                <div className="k">Pró-labore bruto</div>
                <div className="s">IRRF + INSS 11% incidem</div>
              </div>
              <div>
                <div className="v">R$ {formatBRL(prolabore)}</div>
                <div className="pct">IR+INSS R$ {formatBRL(irAnual + inssAnual)}</div>
              </div>
            </div>

            <div className="sim-row lucro">
              <span className="sw"></span>
              <div className="main">
                <div className="k">Distribuição de lucros</div>
                <div className="s">Isenta no ano-base 2025</div>
              </div>
              <div>
                <div className="v">R$ {formatBRL(lucros)}</div>
                <div className="pct mint-ink">0% IR</div>
              </div>
            </div>
          </div>

          <div className="sim-footer">
            <div>
              <span className="lbl">Carga tributária efetiva total</span>
              <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 4 }}>
                R$ {formatBRL(cargaTotal)} de R$ {formatBRL(receita)}
              </div>
            </div>
            <div className="v">{cargaPct.toFixed(1)}%</div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

window.Simulator = Simulator;

// Steps — animated 5-step IRPF declaration walkthrough with Receita-Federal mock panel
function Steps() {
  const [active, setActive] = React.useState(0);

  const steps = [
    {
      n: "01",
      title: "Separe os documentos",
      short: "Informe de Rendimentos da PJ com pró-labore e lucros distribuídos.",
      ficha: "Pré-declaração",
      sideActive: "Início",
      formTitle: "Documentos e informes",
      rows: [
        { lb: "Informe de pró-labore", v: "informe-prolabore-2025.pdf · com IRRF e INSS retidos" },
        { lb: "Informe de lucros distribuídos", v: "informe-lucros-2025.pdf · emitido pela contabilidade" },
        { lb: "Extratos bancários PJ", v: "extrato-anual-pj.pdf" },
      ],
    },
    {
      n: "02",
      title: "Declare o pró-labore",
      short: "Rendimentos tributáveis recebidos de PJ. Informe CNPJ, valor bruto, IRRF e INSS retidos.",
      ficha: "Rendimentos Tributáveis · PJ",
      sideActive: "Rend. Tributáveis de PJ",
      formTitle: "Rendimentos Recebidos de Pessoa Jurídica",
      rows: [
        { lb: "CNPJ da empresa", v: "12.345.678/0001-90" },
        { lb: "Razão social", v: "TECHDEV CONSULTORIA LTDA" },
        { lb: "Rendimento bruto", v: "R$ 36.000,00" },
        { lb: "IRRF retido na fonte", v: "R$ 2.140,00" },
        { lb: "INSS retido", v: "R$ 3.960,00" },
      ],
    },
    {
      n: "03",
      title: "Declare os lucros",
      short: "Rendimentos Isentos e Não Tributáveis → Código 09 · Lucros e Dividendos.",
      ficha: "Rendimentos Isentos",
      sideActive: "Rend. Isentos e Não Trib.",
      formTitle: "Lucros e dividendos recebidos",
      rows: [
        { lb: "Código", v: "09 · Lucros e Dividendos Recebidos" },
        { lb: "CNPJ da fonte pagadora", v: "12.345.678/0001-90" },
        { lb: "Razão social", v: "TECHDEV CONSULTORIA LTDA" },
        { lb: "Valor recebido no ano", v: "R$ 60.000,00" },
      ],
    },
    {
      n: "04",
      title: "Declare sua empresa",
      short: "Bens e Direitos → Grupo 03 · Participações Societárias → Código 02 · Quotas ou quinhões de capital.",
      ficha: "Bens e Direitos",
      sideActive: "Bens e Direitos",
      formTitle: "Participação societária",
      rows: [
        { lb: "Grupo / Código", v: "03 · 02 · Quotas ou quinhões de capital" },
        { lb: "CNPJ da empresa", v: "12.345.678/0001-90" },
        { lb: "Discriminação", v: "Quotas da TECHDEV CONSULTORIA LTDA" },
        { lb: "Situação em 31/12/2024", v: "R$ 10.000,00" },
        { lb: "Situação em 31/12/2025", v: "R$ 10.000,00" },
      ],
    },
    {
      n: "05",
      title: "Revise e envie",
      short: "Conferência de dados, pendências resolvidas, assinatura digital e envio. Prazo: 29/05/2026.",
      ficha: "Verificação · Envio",
      sideActive: "Verificar Pendências",
      formTitle: "Resumo e envio da declaração",
      rows: [
        { lb: "Total de rendimentos", v: "R$ 96.000,00" },
        { lb: "Imposto devido", v: "R$ 2.140,00 (retido em fonte)" },
        { lb: "Saldo a pagar / restituir", v: "Restituição estimada" },
        { lb: "Pendências encontradas", v: "0 · Pronto para envio" },
        { lb: "Prazo final", v: "29/05/2026 · DIRPF 2026" },
      ],
    },
  ];

  const cur = steps[active];

  return (
    <section className="sec" id="steps">
      <SectionHead
        num="03"
        eyebrow="Passo a passo"
        title="Como declarar, passo por passo"
        desc="Cinco etapas — com a interface da Receita Federal mockada para você saber exatamente onde preencher cada número. Foco na DIRPF 2026 · maio/2026 · ano-base 2025."
      />

      <Reveal className="steps-layout">
        <div className="steps-nav">
          {steps.map((s, i) => (
            <button
              key={i}
              className={`step-link ${active === i ? 'active' : ''} ${i < active ? 'done' : ''}`}
              onClick={() => setActive(i)}
            >
              <span className="sn">{i < active ? '✓' : s.n}</span>
              <div>
                <div className="sh">{s.title}</div>
                <div className="sd">{s.short}</div>
              </div>
            </button>
          ))}
        </div>

        <div className="step-panel" key={active}>
          <div className="step-panel-head">
            <div className="dots"><span/><span/><span/></div>
            <div className="url">gov.br › receita-federal › irpf-2026 › {cur.ficha.toLowerCase().replace(/·|\s+/g, '-')}</div>
            <span className="chip chip-mint" style={{ fontSize: 10 }}><Icon name="shield-check" /> GOV.BR</span>
          </div>
          <div className="step-panel-body">
            <div className="rf-app">
              <div className="rf-top">
                <div style={{ width:22, height:22, background:'#FFC23C', borderRadius:4 }}></div>
                <div className="brandr">Receita Federal · IRPF 2026</div>
                <div className="tabs">
                  <span>Identificação</span>
                  <span className="on">{cur.ficha}</span>
                  <span>Resumo</span>
                </div>
              </div>
              <div className="rf-body">
                <div className="rf-side">
                  {['Identificação do Contribuinte','Rend. Tributáveis de PJ','Rend. Isentos e Não Trib.','Bens e Direitos','Dívidas e Ônus','Verificar Pendências','Imprimir'].map(x => (
                    <div key={x} className={`sl ${cur.sideActive === x ? 'on' : ''}`}>
                      <Icon name={cur.sideActive === x ? 'chevron-right' : 'circle'} /> {x}
                    </div>
                  ))}
                </div>
                <div className="rf-main">
                  <h5>{cur.formTitle}</h5>
                  {cur.rows.map((r, idx) => (
                    <div className="rf-row" key={r.lb} style={{ animation:`fadeSlide 420ms ${idx*80}ms both` }}>
                      <span className="lb">{r.lb}</span>
                      <div className="ip filled"><span>{r.v}</span></div>
                    </div>
                  ))}
                  <div style={{ display:'flex', gap:8, marginTop:22, justifyContent:'flex-end' }}>
                    <button style={{ padding:'8px 16px', border:'1px solid #D0D5DD', background:'#fff', borderRadius:6, fontSize:13, color:'#344054' }}>Cancelar</button>
                    <button style={{ padding:'8px 16px', border:'none', background:'#003E7E', color:'#fff', borderRadius:6, fontSize:13, fontWeight:500 }}>
                      {active === 4 ? 'Transmitir declaração' : 'Salvar e avançar'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <style>{`
        @keyframes fadeSlide { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: translateY(0) } }
      `}</style>
    </section>
  );
}

window.Steps = Steps;

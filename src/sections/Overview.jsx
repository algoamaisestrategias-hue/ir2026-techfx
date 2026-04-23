// Overview — animated flow of money from client abroad → PJ → Pessoa Física
function Overview() {
  const nodes = [
    { tag: "Origem", icon: "globe-2", title: "Cliente no exterior", sub: "Empresa estrangeira paga por serviço prestado em moeda estrangeira (USD, EUR, GBP…)" },
    { tag: "Câmbio", icon: "arrow-left-right", title: "Conversão FX", sub: "Contrato de câmbio fecha a operação e credita reais na sua PJ. IOF zero no ingresso de receita de exportação." },
    { tag: "Empresa", icon: "building-2", title: "Sua PJ", sub: "Fatura, impostos recolhidos pelo regime (Simples, Presumido, Real). O que sobra é lucro distribuível." },
    { tag: "Você", icon: "user", title: "Pessoa física", sub: "Recebe via pró-labore (tributado) e/ou distribuição de lucros (isenta no ano-base 2025)." },
  ];

  return (
    <section className="sec" id="overview">
      <SectionHead
        num="01"
        eyebrow="Visão geral"
        title="Como o dinheiro chega até você"
        desc="Antes de cair na sua pessoa física, todo valor recebido do exterior passa pela PJ e pela contabilidade tributária do seu regime. Entender esse trajeto é o que desbloqueia qualquer planejamento."
      />

      <Reveal className="flow">
        {nodes.map((n, i) => (
          <React.Fragment key={i}>
            <div className="flow-node" style={{ animationDelay: `${i * 120}ms` }}>
              <span className="fn-tag">{n.tag}</span>
              <div>
                <div className="fn-ico"><Icon name={n.icon} /></div>
              </div>
              <div>
                <div className="fn-title">{n.title}</div>
                <div className="fn-sub" style={{ marginTop: 8 }}>{n.sub}</div>
              </div>
            </div>
            {i < nodes.length - 1 && (
              <div className="flow-arr" aria-hidden>
                <svg viewBox="0 0 48 8">
                  <line x1="0" y1="4" x2="48" y2="4" className="flow-path" />
                  <circle cx="4" cy="4" r="3" className="flow-dot">
                    <animate attributeName="cx" from="0" to="48" dur="2.4s" repeatCount="indefinite" />
                  </circle>
                </svg>
              </div>
            )}
          </React.Fragment>
        ))}
      </Reveal>

      <Reveal delay={2} className="flow-legend">
        <div className="ll">
          <span className="k"><Icon name="percent" /></span>
          <div className="v">
            <b>Carga tributária da PJ</b> varia de <b className="mint-ink">4% a 33%</b> no Simples Nacional, dependendo do anexo, da atividade e do faturamento. Lucro Presumido e Real têm regras próprias.
          </div>
        </div>
        <div className="ll">
          <span className="k"><Icon name="banknote" /></span>
          <div className="v">
            Do valor líquido na PJ, os sócios recebem como <b>pró-labore</b> (tributado com IRRF progressivo + INSS 11%) e/ou <b>distribuição de lucros</b> (isenta no ano-base 2025).
          </div>
        </div>
        <div className="ll">
          <span className="k"><Icon name="file-warning" /></span>
          <div className="v">
            Mesmo sendo <b>isentos</b>, os lucros precisam aparecer em <b>Rendimentos Isentos e Não Tributáveis</b> na declaração. Omitir gera malha fina.
          </div>
        </div>
        <div className="ll">
          <span className="k"><Icon name="shield" /></span>
          <div className="v">
            A Receita cruza dados via <b>e-Financeira</b>, <b>EFD-Reinf</b>, <b>eSocial</b>, <b>DCTFWeb</b>, <b>ECD</b>, <b>ECF</b> e acordos internacionais (<b>CRS/FATCA</b>). Transparência total é a regra do jogo.
          </div>
        </div>
      </Reveal>
    </section>
  );
}

window.Overview = Overview;

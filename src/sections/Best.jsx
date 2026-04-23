// Best practices + CRS / FATCA
function Best() {
  const rows = [
    "Mantenha controle financeiro da PJ separado da PF — nunca misture contas.",
    "Fature todos os meses com nota fiscal eletrônica, mesmo para cliente no exterior.",
    "Mantenha pró-labore mínimo (1 salário mínimo) se você trabalha na empresa — é obrigação legal, não opção.",
    "Emita informes de rendimentos da PJ todo início de ano (pró-labore + lucros).",
    "Guarde contratos de câmbio, extratos e notas fiscais por 5 anos (prazo decadencial).",
    "Se tiver ativos no exterior ≥ US$ 1 milhão, entregue a CBE ao Bacen (anual ou trimestral).",
    "Nunca omita rendimentos: a Receita cruza dados com mais de 100 jurisdições via CRS/FATCA.",
  ];
  return (
    <section className="sec" id="best">
      <SectionHead
        num="06"
        eyebrow="Boas práticas"
        title="Recomendações que evitam a malha fina"
        desc="Sete hábitos simples que separam PJs tranquilos de PJs que acordam com intimação."
      />

      <Reveal className="best-hero">
        <div className="best-list">
          {rows.map((r, i) => (
            <div className="best-row" key={i}>
              <span className="num">0{i + 1}</span>
              <span className="txt">{r}</span>
              <span className="ico"><Icon name="arrow-up-right" /></span>
            </div>
          ))}
        </div>

        <div className="crs-card">
          <div className="crs-globe"></div>
          <span className="chip chip-mint" style={{ position:'relative' }}><Icon name="globe" /> Transparência internacional</span>
          <h3>A Receita enxerga<br/>seus dados globais.</h3>
          <p>
            Por meio dos acordos <b>CRS</b> (Common Reporting Standard, padrão OCDE) e <b>FATCA</b> (com os EUA),
            a Receita Federal troca informações bancárias e financeiras com mais de <b>100 jurisdições</b>.
            A partir de 2026, o Brasil opera na versão <b>CRS 2.0</b>, com escopo ampliado para cripto e produtos digitais.
            Omitir <b>não é opção</b> — é risco.
          </p>
          <div className="crs-badges">
            <span className="bdg">CRS · OECD (+100 jurisdições)</span>
            <span className="bdg">FATCA · US Treasury</span>
            <span className="bdg">e-Financeira · EFD-Reinf · DCTFWeb</span>
            <span className="bdg">CBE · Bacen</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

window.Best = Best;

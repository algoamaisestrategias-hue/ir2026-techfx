// FAQ — accordion
function FAQ() {
  const [open, setOpen] = React.useState(0);
  const items = [
    {
      q: "Preciso pagar Carnê-Leão se recebo do exterior?",
      a: (
        <>
          <p>Depende de como você recebe. <span className="hl">Se recebe pela sua PJ (CNPJ)</span>, quem recebe é a empresa — sem Carnê-Leão.</p>
          <p><span className="hl-warn">Se recebe direto como pessoa física</span>, sim: Carnê-Leão obrigatório até o último dia útil do mês seguinte, pela tabela progressiva.</p>
        </>
      )
    },
    {
      q: "Posso receber direto em dólar na minha conta PF?",
      a: (
        <>
          <p>Pode, mas <span className="hl-warn">perde a eficiência tributária da PJ</span> e entra no Carnê-Leão pela tabela progressiva (até 27,5%).</p>
          <p>Para quem fatura acima de alguns milhares de dólares por mês, a PJ quase sempre compensa.</p>
        </>
      )
    },
    {
      q: "Preciso declarar a conta da minha PJ no exterior?",
      a: (
        <>
          <p><span className="hl">Não na sua declaração pessoal.</span> Ela entra na escrituração da empresa (ECD/ECF) e, se os ativos no exterior ultrapassarem <b>US$ 1 milhão</b>, precisa ser reportada ao Bacen via <b>CBE</b> (Capitais Brasileiros no Exterior).</p>
        </>
      )
    },
    {
      q: "Existe valor mínimo para declarar rendimentos do exterior?",
      a: (
        <>
          <p><span className="hl">Não existe piso de isenção por origem estrangeira.</span> Você declara se se enquadrar nas regras gerais de obrigatoriedade da DIRPF: rendimentos tributáveis {'>'} R$ 33.888 no ano, bens {'>'} R$ 800 mil, etc.</p>
        </>
      )
    },
    {
      q: "E se eu esquecer de declarar lucros isentos?",
      a: (
        <>
          <p>A <b>isenção</b> não dispensa a <b>declaração</b>. Omitir gera malha fina. A multa por atraso na entrega vai até <span className="hl-warn">20% do imposto devido</span> (mínimo R$ 165,74).</p>
          <p>Mas a <b>multa de ofício por omissão</b> de rendimentos em autuação fiscal é de <span className="hl-warn">75% sobre o imposto apurado</span>, podendo chegar a 150% com dolo. Corrija por declaração retificadora o quanto antes.</p>
        </>
      )
    },
    {
      q: "Preciso declarar o contrato de câmbio?",
      a: (
        <>
          <p>O contrato em si não entra na DIRPF, mas os valores recebidos sim.</p>
          <p><span className="hl">Guarde os contratos por pelo menos 5 anos</span> — a Receita pode solicitar a qualquer momento dentro do prazo decadencial.</p>
        </>
      )
    },
    {
      q: "IOF incide em recebimento do exterior via PJ?",
      a: (
        <>
          <p><span className="hl">Zero</span>, quando o contrato é classificado como <b>receita de exportação de bens ou serviços</b>.</p>
          <p>Para outras naturezas cambiais (doação, aporte, remessa não-exportação), incide a <span className="hl-warn">alíquota geral de 0,38%</span>.</p>
        </>
      )
    },
    {
      q: "Como funciona o fator R no Simples Nacional?",
      a: (
        <>
          <p>O <b>fator R</b> compara a folha dos 12 meses anteriores (incluindo pró-labore e encargos) ÷ receita bruta dos 12 meses.</p>
          <p>Se for <span className="hl">≥ 28%</span>, sua atividade intelectual migra do Anexo V (15,5%–30,5%) para o Anexo III (6%–33%). Para a maioria dos PJs de tech, <b>Anexo III é significativamente mais barato</b>.</p>
        </>
      )
    },
  ];

  return (
    <section className="sec sec-narrow" id="faq">
      <SectionHead
        num="05"
        eyebrow="Dúvidas comuns"
        title="Perguntas que todo PJ exportador faz"
        desc="Respostas objetivas para os casos que mais aparecem no nosso suporte."
      />

      <Reveal className="faq-grid">
        {items.map((it, i) => (
          <div key={i} className="faq-item" data-open={open === i}>
            <div className="faq-q" onClick={() => setOpen(open === i ? -1 : i)}>
              <div className="qtext">{it.q}</div>
              <div className="toggle"><Icon name="plus" /></div>
            </div>
            <div className="faq-a">{it.a}</div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

window.FAQ = FAQ;

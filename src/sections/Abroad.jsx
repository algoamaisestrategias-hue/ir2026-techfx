// Abroad — contas no exterior
function Abroad() {
  return (
    <section className="sec" id="abroad">
      <SectionHead
        num="04"
        eyebrow="Exterior e câmbio"
        title="Contas no exterior"
        desc="Quem recebe de fora precisa saber exatamente o que entra ou não entra na declaração."
      />

      <Reveal className="ab-grid">
        <div className="ab-card ok">
          <div className="ab-card-ico"><Icon name="user-check" /></div>
          <div className="chip chip-mint" style={{ alignSelf:'flex-start', marginBottom: 12 }}><Icon name="check" /> Declare</div>
          <h4>Conta em nome da <span className="yes">pessoa física</span></h4>
          <p>Precisa ser declarada em <b>Bens e Direitos → Grupo 06 · Depósito à vista e numerário</b> (código 01 corrente, 02 poupança, 11 espécie). Obrigatório se saldo em 31/12 {'>'} R$ 140,00.</p>
          <ul>
            <li>Banco / país <span>obrigatório</span></li>
            <li>Número da conta <span>obrigatório</span></li>
            <li>Saldo em 31/12 · moeda original <span>convertido a BRL</span></li>
            <li>Conversão · PTAX de compra do último dia útil do ano <span>Bacen</span></li>
          </ul>
        </div>

        <div className="ab-card no-fill">
          <div className="ab-card-ico"><Icon name="building" /></div>
          <div className="chip chip-warn" style={{ alignSelf:'flex-start', marginBottom: 12, background:'rgba(249,112,102,0.1)', borderColor:'rgba(249,112,102,0.3)', color:'#F97066' }}>
            <Icon name="x" /> Não entra na PF
          </div>
          <h4>Conta em nome da <span className="no">pessoa jurídica</span></h4>
          <p>Conta da sua PJ no exterior <b>não entra</b> na declaração da pessoa física — é patrimônio da empresa, reportado na ECD/ECF da PJ.</p>
          <ul>
            <li>Aparece na ECD/ECF da empresa <span>PJ</span></li>
            <li>Reflete no balanço patrimonial <span>PJ</span></li>
            <li>Lucros distribuídos · aparecem na PF <span>código 09</span></li>
            <li>Ativos no exterior ≥ US$ 1 mi · exige CBE no Bacen <span>anual/trimestral</span></li>
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

window.Abroad = Abroad;

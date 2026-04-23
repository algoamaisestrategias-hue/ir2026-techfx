// Hero — full-bleed futuristic intro
function HeroVideoBg() {
  const vidRef = React.useRef(null);
  React.useEffect(() => {
    const v = vidRef.current;
    if (!v) return;
    const src = "https://stream.mux.com/BuGGTsiXq1T00WUb8qfURrHkTCbhrkfFLSv4uAOZzdhw.m3u8";
    v.muted = true;
    v.playsInline = true;
    const tryPlay = () => { v.play().catch(() => {}); };
    if (v.canPlayType('application/vnd.apple.mpegurl')) {
      v.src = src;
      v.addEventListener('loadedmetadata', tryPlay, { once: true });
      tryPlay();
      return;
    }
    const ensureHls = () =>
      new Promise((resolve) => {
        if (window.Hls) return resolve(window.Hls);
        const s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/npm/hls.js@1.5.15/dist/hls.min.js';
        s.onload = () => resolve(window.Hls);
        document.head.appendChild(s);
      });
    let hls;
    ensureHls().then((Hls) => {
      if (Hls && Hls.isSupported()) {
        hls = new Hls({ capLevelToPlayerSize: true });
        hls.loadSource(src);
        hls.attachMedia(v);
        hls.on(Hls.Events.MANIFEST_PARSED, tryPlay);
      } else {
        v.src = src;
        v.addEventListener('loadedmetadata', tryPlay, { once: true });
      }
      tryPlay();
    });
    const resume = () => { tryPlay(); };
    document.addEventListener('pointerdown', resume, { once: true });
    return () => {
      if (hls) hls.destroy();
      document.removeEventListener('pointerdown', resume);
    };
  }, []);

  return (
    <div className="hero-video" aria-hidden>
      <video ref={vidRef} autoPlay muted loop playsInline preload="auto" defaultMuted />
      <div className="hero-video-mask" />
    </div>
  );
}

function Hero() {
  const [txt, setTxt] = React.useState('');
  const full = "recebe do exterior";
  React.useEffect(() => {
    let i = 0;
    let cancelled = false;
    const type = () => {
      if (cancelled) return;
      if (i <= full.length) {
        setTxt(full.slice(0, i));
        i++;
        setTimeout(type, 90);
      }
    };
    setTimeout(type, 800);
    return () => { cancelled = true; };
  }, []);

  return (
    <header className="hero">
      <HeroVideoBg />

      <div className="hero-kicker reveal in">
        <span className="chip">
          <span className="dot"></span>
          Ano-Base 2025 · Declaração 2026
        </span>
        <span className="chip chip-violet">
          <Icon name="sparkles" /> Guia interativo por TechFX
        </span>
      </div>

      <Reveal as="h1">
        Imposto de Renda<br />
        para quem <em>{txt}<span className="caret">|</span></em>
      </Reveal>

      <Reveal delay={2}>
        <p className="lead" style={{ fontSize: 20, maxWidth: 720 }}>
          O guia completo, visual e interativo para profissionais de tecnologia e PJs brasileiros
          que recebem pagamentos internacionais.
        </p>
      </Reveal>

      <Reveal delay={3} className="subline">
        <a className="btn btn-ghost" href="#overview">
          <Icon name="arrow-down" /> Explorar o guia
        </a>
        <a className="btn btn-mint" href="https://www.techfx.com.br/?utm_source=material&utm_medium=techfx&utm_campaign=ir2026&utm_content=guia" target="_blank" rel="noreferrer">
          <Icon name="arrow-right" /> Abrir conta TechFX
        </a>
      </Reveal>

      <Reveal delay={4} className="hero-meta">
        <div className="cell">
          <span className="label">Carga tributária PJ</span>
          <div className="value">4% – 33%</div>
          <div className="sub">no Simples Nacional, conforme anexo e faturamento</div>
        </div>
        <div className="cell">
          <span className="label">IOF em câmbio PJ</span>
          <div className="value mint-ink">0%</div>
          <div className="sub">no ingresso de receita de exportação</div>
        </div>
        <div className="cell">
          <span className="label">Multa mínima por atraso</span>
          <div className="value">R$ 165,74</div>
          <div className="sub">até 20% do imposto devido</div>
        </div>
        <div className="cell">
          <span className="label">Prazo para declarar</span>
          <div className="value">29 / 05</div>
          <div className="sub">DIRPF 2026 · ano-base 2025</div>
        </div>
      </Reveal>

      <Reveal delay={5} className="ticker">
        <span className="tag">Guia</span>
        <div className="ticker-track">
          <span className="item"><Icon name="briefcase" /> Simples Nacional <b>Anexo III 6%</b> · faixa inicial</span>
          <span className="sep">●</span>
          <span className="item"><Icon name="file-text" /> Lei 15.270/2025 <b>efeitos a partir de 01/01/2026</b></span>
          <span className="sep">●</span>
          <span className="item"><Icon name="shield-check" /> PJ exportadora <b>IOF zero no ingresso</b></span>
          <span className="sep">●</span>
          <span className="item"><Icon name="briefcase" /> Simples Nacional <b>Anexo III 6%</b> · faixa inicial</span>
          <span className="sep">●</span>
          <span className="item"><Icon name="file-text" /> Lei 15.270/2025 <b>efeitos a partir de 01/01/2026</b></span>
          <span className="sep">●</span>
          <span className="item"><Icon name="shield-check" /> PJ exportadora <b>IOF zero no ingresso</b></span>
        </div>
      </Reveal>

      <style>{`
        .caret{display:inline-block;width:4px;margin-left:4px;animation:blink 1s steps(1) infinite;color:var(--mint)}
        @keyframes blink{50%{opacity:0}}
      `}</style>
    </header>
  );
}

window.Hero = Hero;

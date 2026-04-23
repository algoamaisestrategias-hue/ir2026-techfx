// Shared UI pieces: background scene, topnav, progress bar
const { useEffect: uE, useState: uS, useRef: uR } = React;

function BgScene() {
  return (
    <div className="bg-scene">
      <div className="bg-grid"></div>
      <div className="bg-glow-a"></div>
      <div className="bg-glow-b"></div>
      <div className="bg-noise"></div>
    </div>
  );
}

function ScrollProgress() {
  const [pct, setPct] = uS(0);
  uE(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop;
      const max = h.scrollHeight - h.clientHeight;
      setPct(max > 0 ? (scrolled / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className="scroll-prog">
      <div className="bar" style={{ width: pct + '%' }}></div>
    </div>
  );
}

const NAV_SECTIONS = [
  { id: 'overview', label: 'Visão geral' },
  { id: 'transfers', label: 'Pró-labore vs Lucros' },
  { id: 'steps', label: 'Passo a passo' },
  { id: 'abroad', label: 'Exterior' },
  { id: 'faq', label: 'Dúvidas' },
];

function TopNav() {
  const [active, setActive] = uS('overview');
  uE(() => {
    const onScroll = () => {
      let cur = 'overview';
      for (const s of NAV_SECTIONS) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top < 120) cur = s.id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <nav className="topnav">
      <div className="topnav-inner">
        <div className="brand">
          <BrandMark width={28} height={20} />
          <span>TechFX</span>
          <span className="brand-tag">Guia IR 2026</span>
        </div>
        <div className="nav-center">
          {NAV_SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className={active === s.id ? 'active' : ''}>
              {s.label}
            </a>
          ))}
        </div>
        <div className="nav-right">
          <a className="btn btn-mint" href="https://www.techfx.com.br/?utm_source=material&utm_medium=techfx&utm_campaign=ir2026&utm_content=guia" target="_blank" rel="noreferrer">
            <Icon name="arrow-right" /> Abrir conta TechFX
          </a>
        </div>
      </div>
    </nav>
  );
}

function SectionHead({ num, eyebrow, title, desc, align = 'left', className = '' }) {
  return (
    <div className={`sec-head ${className}`} style={align === 'center' ? { textAlign: 'center', margin: '0 auto 72px' } : null}>
      <div className="num">{num} · {eyebrow}</div>
      <h2>{title}</h2>
      {desc && <p>{desc}</p>}
    </div>
  );
}

Object.assign(window, { BgScene, ScrollProgress, TopNav, SectionHead });

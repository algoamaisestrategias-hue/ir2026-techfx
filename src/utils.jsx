// Utility helpers — formatting, hooks, etc
const { useEffect, useState, useRef, useMemo, useCallback } = React;

function formatBRL(n, digits = 0) {
  return (n || 0).toLocaleString('pt-BR', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

function useIntersection(ref, { threshold = 0.15, once = true } = {}) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) io.unobserve(el);
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return visible;
}

function Reveal({ children, delay = 0, as: Tag = 'div', className = '', ...rest }) {
  const ref = useRef(null);
  const inView = useIntersection(ref);
  const delayClass = delay ? `reveal-delay-${Math.min(5, delay)}` : '';
  return (
    <Tag ref={ref} className={`reveal ${delayClass} ${inView ? 'in' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

// Number that animates when scrolled into view
function AnimNum({ value, duration = 1400, prefix = '', suffix = '', decimals = 0 }) {
  const ref = useRef(null);
  const inView = useIntersection(ref);
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const from = 0;
    const to = value;
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(from + (to - from) * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);
  return (
    <span ref={ref}>
      {prefix}
      {display.toLocaleString('pt-BR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

// Init lucide icons after each render
function useLucideIcons(deps = []) {
  useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  }, deps);
}

function Icon({ name, size, className, ...rest }) {
  // Renders an <i> that lucide swaps out to SVG after mount
  return <i data-lucide={name} className={className} style={size ? { width: size, height: size } : undefined} {...rest}></i>;
}

function BrandMark({ width = 28, height = 20 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 48 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="0"  y="0"  width="18" height="6" fill="#12E999"/>
      <rect x="0"  y="0"  width="6"  height="36" fill="#12E999"/>
      <rect x="0"  y="30" width="18" height="6" fill="#12E999"/>
      <rect x="30" y="0"  width="18" height="6" fill="#12E999"/>
      <rect x="42" y="0"  width="6"  height="36" fill="#12E999"/>
      <rect x="30" y="30" width="18" height="6" fill="#12E999"/>
    </svg>
  );
}

Object.assign(window, { formatBRL, useIntersection, Reveal, AnimNum, useLucideIcons, Icon, BrandMark });

'use client';
import { useEffect, useRef, useState } from 'react';

const F: { v: string; n?: number; l: string; d: string }[] = [
  { v: '30', n: 30, l: 'languages & file formats', d: 'M8 7l-5 5 5 5M16 7l5 5-5 5' },
  { v: 'Local', l: 'AI with Ollama', d: 'M6 6h12v12H6zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4' },
  { v: 'Free', l: 'version available', d: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z' },
];

export default function Facts() {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);

  // counts 0 → 30 each time the band scrolls into view
  useEffect(() => {
    const el = ref.current!;
    const rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (!e.isIntersecting) { setN(0); return; }
      if (rm) { setN(30); return; }
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / 1500);
        setN(Math.round(30 * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="rv tint"><div className="w">
      <div className="fb" ref={ref}>
        {F.map((f, i) => (
          <div key={f.v} className="fb-c" style={{ ['--i' as string]: i } as React.CSSProperties}>
            <span className="fb-ico"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={f.d} /></svg></span>
            <div className="fb-v"><span>{f.n ? n : f.v}</span></div>
            <p className="fb-l">{f.l}</p>
          </div>
        ))}
      </div>
    </div></section>
  );
}

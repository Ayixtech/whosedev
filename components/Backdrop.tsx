'use client';
import { useEffect, useRef } from 'react';

type P = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; l: number; a: number; h: number; ph: number };

export default function Backdrop() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!; const x = c.getContext('2d')!;
    const rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let W = 0, H = 0, raf = 0, t = 0, ps: P[] = [];
    const m = { x: -9999, y: -9999 };
    const size = () => {
      W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr;
      c.style.width = W + 'px'; c.style.height = H + 'px'; x.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(520, Math.floor((W * H) / 3200));
      ps = Array.from({ length: n }, () => { const hx = Math.random() * W, hy = Math.random() * H; return { hx, hy, x: hx, y: hy, vx: 0, vy: 0, l: Math.random() * 5 + 3, a: Math.random() * 0.55 + 0.2, h: Math.random(), ph: Math.random() * 6.28 }; });
    };
    const mv = (e: PointerEvent) => { m.x = e.clientX; m.y = e.clientY; };
    const lv = () => { m.x = m.y = -9999; };
    const draw = () => {
      t += 0.008; x.clearRect(0, 0, W, H); x.lineCap = 'round'; x.lineWidth = 1.4;
      for (const p of ps) {
        let ax = (p.hx + Math.cos(t + p.ph) * 18 - p.x) * 0.01, ay = (p.hy + Math.sin(t * 0.8 + p.ph) * 18 - p.y) * 0.01;
        const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy);
        if (d < 170 && d > 0.1) { const f = 1 - d / 170; ax += (dx / d) * f * 1.4 - (dy / d) * f * 0.6; ay += (dy / d) * f * 1.4 + (dx / d) * f * 0.6; }
        p.vx = (p.vx + ax) * 0.9; p.vy = (p.vy + ay) * 0.9; p.x += p.vx; p.y += p.vy;
        const sp = Math.min(Math.hypot(p.vx, p.vy), 6), ang = sp > 0.05 ? Math.atan2(p.vy, p.vx) : p.ph, len = p.l + sp * 2.2;
        x.strokeStyle = `hsla(${255 + p.h * 35},90%,${72 + p.h * 18}%,${p.a})`;
        x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x + Math.cos(ang) * len, p.y + Math.sin(ang) * len); x.stroke();
      }
      if (!rm) raf = requestAnimationFrame(draw);
    };
    size(); draw();
    addEventListener('resize', size); addEventListener('pointermove', mv); document.addEventListener('pointerleave', lv);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('pointermove', mv); document.removeEventListener('pointerleave', lv); };
  }, []);
  return (<><canvas ref={ref} className="bg" aria-hidden="true" /><div className="glow" /></>);
}

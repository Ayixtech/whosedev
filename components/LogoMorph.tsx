'use client';
import { useEffect, useRef, useState } from 'react';
import { useIntroDone } from './intro';

const SRC = 160, TILE = 120, MORPH = 3200, TOTAL = 3700;
const LOGO_D =
  'M24 0H76A24 24 0 0 1 100 24V76A24 24 0 0 1 76 100H24A24 24 0 0 1 0 76V24A24 24 0 0 1 24 0Z ' +
  'M15 24.8H22.6Q24.2 24.8 24.2 26.4V50C24.2 58.5 28.5 64.4 34.6 64.4Q36.7 64.4 36.7 62V38C36.7 31 41.5 25 49 24.9H69C82 25 89.2 34 89.2 47C89.2 62 81 74.9 66 74.9H50.6Q48.9 74.9 48.9 73.2V70.5L55.3 61.9Q58.6 59.9 58.8 61L59.1 65.4Q59.3 66.8 61 66.8H67C75 66.8 79.6 60 79.6 49C79.6 40 75 33.4 68 33.4H51Q47 33.4 47 37.6V62Q47 64.5 45.5 66.2L38.3 73.8Q37.2 74.9 35.6 74.9C22 74.9 13.3 66 13.3 50V26.4Q13.3 24.8 15 24.8Z';

export function LogoMark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id="wd-grad" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#F2059E" /><stop offset="1" stopColor="#998DFF" /></linearGradient>
      </defs>
      <path d={LOGO_D} fill="url(#wd-grad)" fillRule="evenodd" />
    </svg>
  );
}

function targets(n: number) {
  const off = document.createElement('canvas'); off.width = off.height = SRC;
  const o = off.getContext('2d', { willReadFrequently: true })!;
  o.scale(SRC / 100, SRC / 100);
  const g = o.createLinearGradient(0, 0, 100, 0); g.addColorStop(0, '#F2059E'); g.addColorStop(1, '#998DFF');
  o.fillStyle = g; o.fill(new Path2D(LOGO_D), 'evenodd');
  const d = o.getImageData(0, 0, SRC, SRC).data;
  const px: { x: number; y: number; r: number; g: number; b: number }[] = [];
  for (let y = 0; y < SRC; y++) for (let x = 0; x < SRC; x++) { const i = (y * SRC + x) * 4; if (d[i + 3] > 200) px.push({ x, y, r: d[i], g: d[i + 1], b: d[i + 2] }); }
  for (let i = px.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [px[i], px[j]] = [px[j], px[i]]; }
  return px.slice(0, n);
}

// sits behind the top part of the hero: plays after the intro logo, every time the intro finishes
export default function LogoMorph() {
  const ready = useIntroDone();
  const box = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);
  const [pos, setPos] = useState({ x: -999, y: -999 });

  useEffect(() => {
    const c = cv.current!;
    if (!ready) {
      // intro is (re)starting: clear everything
      setDone(false);
      c.getContext('2d')?.clearRect(0, 0, c.width, c.height);
      return;
    }
    const b = box.current!.getBoundingClientRect();
    const w = b.width, h = b.height;
    const cx = w - 190, cy = h * 0.46;
    setPos({ x: cx, y: cy }); setDone(false);
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) { setDone(true); return; }

    const ctx = c.getContext('2d')!;
    const dpr = Math.min(2, devicePixelRatio || 1);
    c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const N = 1100, k = TILE / SRC, ox = cx - TILE / 2, oy = cy - TILE / 2;
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const ps = targets(N).map((t, i) => ({
      tx: ox + t.x * k, ty: oy + t.y * k,
      sx: Math.random() * w, sy: Math.random() * h,
      dl: Math.random() * 500, r: 0.8 + Math.random() * 0.7, a: 0.4 + Math.random() * 0.35,
      from: i % 5 < 3 ? [109, 79, 232] : [13, 20, 38],
      to: [t.r, t.g, t.b], ph: Math.random() * 6.28,
    }));
    const start = performance.now(); let raf = 0;
    const draw = (now: number) => {
      const t = now - start; ctx.clearRect(0, 0, w, h);
      const fade = Math.min(1, t / 500);
      for (const p of ps) {
        const e = ease(Math.min(1, Math.max(0, (t - p.dl) / MORPH)));
        const rot = (1 - e) * 2.6, dx = p.sx - cx, dy = p.sy - cy, cs = Math.cos(rot), sn = Math.sin(rot);
        const bx = cx + dx * cs - dy * sn, by = cy + dx * sn + dy * cs;
        const x = bx + (p.tx - bx) * e + Math.sin(now * 0.0015 + p.ph) * 1.2 * (1 - e);
        const y = by + (p.ty - by) * e + Math.cos(now * 0.0015 + p.ph) * 1.2 * (1 - e);
        const cr = Math.round(p.from[0] + (p.to[0] - p.from[0]) * e), cg = Math.round(p.from[1] + (p.to[1] - p.from[1]) * e), cb = Math.round(p.from[2] + (p.to[2] - p.from[2]) * e);
        ctx.fillStyle = `rgba(${cr},${cg},${cb},${p.a * fade})`;
        ctx.beginPath(); ctx.arc(x, y, p.r, 0, 6.2832); ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    const tm = setTimeout(() => { cancelAnimationFrame(raf); setDone(true); }, TOTAL);
    return () => { cancelAnimationFrame(raf); clearTimeout(tm); };
  }, [ready]);

  return (
    <div ref={box} className={'lm' + (done ? ' done' : '')} aria-hidden="true">
      <canvas ref={cv} />
      <div className="lm-logo" style={{ left: pos.x - TILE / 2, top: pos.y - TILE / 2 }}><LogoMark size={TILE} /></div>
    </div>
  );
}
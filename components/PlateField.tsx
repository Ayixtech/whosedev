// 'use client';
// import { useEffect, useRef, type CSSProperties } from 'react';

// // n = file in /public/collage (n-d.jpg purple original, n-l.jpg grey halftone)
// // x,y = start position in the stage (%) · w = width px · ar = width/height · d = depth (small = far, slow, blurry)
// // op = opacity at rest · bl = blur at rest (px) · t = bob loop (s) · dl = start offset · dy = bob (px) · r = tilt (deg)
// const P = [
//   { n: 'ladies',     x: 4,  y: 5,  w: 170, ar: 0.75,  d: 0.7,  op: 0.6,  bl: 1,   t: 14, dl: -9,  dy: 9,  r: 0.8,  bp: 'right center' },
//   { n: 'palms',      x: 14, y: 30, w: 110, ar: 1,     d: 0.3,  op: 0.45, bl: 3,   t: 18, dl: -6,  dy: 6,  r: -0.5, bp: 'left center' },
//   { n: 'drive',      x: 0,  y: 42, w: 230, ar: 1.6,   d: 0.85, op: 0.65, bl: 0,   t: 12, dl: -4,  dy: 10, r: -0.7, bp: 'left center' },
//   { n: 'lifeguard',  x: 20, y: 68, w: 140, ar: 1.333, d: 0.45, op: 0.5,  bl: 2,   t: 16, dl: -10, dy: 8,  r: 0.6,  bp: 'right center' },
//   { n: 'cypress',    x: 8,  y: 85, w: 120, ar: 1.6,   d: 0.35, op: 0.45, bl: 3,   t: 19, dl: -3,  dy: 6,  r: -0.4, bp: 'right center' },
//   { n: 'bells',      x: 30, y: -4, w: 150, ar: 1.6,   d: 0.3,  op: 0.45, bl: 3,   t: 17, dl: -12, dy: 6,  r: 0.5,  bp: 'right center' },
//   { n: 'goldengate', x: 55, y: -7, w: 190, ar: 1.6,   d: 0.4,  op: 0.5,  bl: 2,   t: 15, dl: -2,  dy: 7,  r: 0.4,  bp: 'right center' },
//   { n: 'halfdome',   x: 78, y: 1,  w: 230, ar: 1.6,   d: 0.6,  op: 0.65, bl: 1,   t: 13, dl: -8,  dy: 9,  r: -0.8, bp: 'right center' },
//   { n: 'joshua',     x: 90, y: 27, w: 150, ar: 0.8,   d: 0.75, op: 0.6,  bl: 0,   t: 12, dl: -5,  dy: 10, r: 1.0,  bp: 'right center' },
//   { n: 'ferris',     x: 66, y: 52, w: 200, ar: 1.333, d: 0.5,  op: 0.55, bl: 1.5, t: 15, dl: -11, dy: 8,  r: -0.7, bp: 'right center' },
//   { n: 'surf',       x: 94, y: 62, w: 110, ar: 0.75,  d: 0.45, op: 0.5,  bl: 2,   t: 17, dl: -7,  dy: 7,  r: -0.9, bp: 'left center' },
//   { n: 'redwood',    x: 84, y: 81, w: 170, ar: 1.6,   d: 0.6,  op: 0.6,  bl: 0.5, t: 14, dl: -1,  dy: 8,  r: 0.4,  bp: 'left center' },
//   { n: 'poppies',    x: 44, y: 93, w: 130, ar: 1.333, d: 0.3,  op: 0.45, bl: 3,   t: 18, dl: -13, dy: 6,  r: 0.5,  bp: 'left center' },
// ];

// // Plates travel left to right in depth lanes (nearer = faster), wrap around, and pass behind the product window.
// // A scanner lens roams the field and unmasks the plates it passes over.
// export default function PlateField() {
//   const box = useRef<HTMLDivElement>(null);
//   const pl = useRef<(HTMLDivElement | null)[]>([]);

//   useEffect(() => {
//     const el = box.current!;
//     const rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
//     let px = 0, py = 0, lx = 0, ly = 0, mx = 0, my = 0, raf = 0, on = false, seen = -1e9, first = true, t0 = 0;
//     const W2 = (2 * Math.PI) / 20; // the speed breathes on a ~20 s cycle

//     const mv = (e: PointerEvent) => { px = e.clientX; py = e.clientY; seen = performance.now(); };

//     const frame = (now: number) => {
//       if (!t0) t0 = now;
//       const t = rm ? 0 : (now - t0) / 1000;
//       const r = el.getBoundingClientRect();
//       const idle = now - seen > 2500;
//       const tx = idle ? r.left + r.width * (0.5 + 0.47 * Math.sin(now * 0.00022)) : px;
//       const ty = idle ? r.top + r.height * (0.5 + 0.42 * Math.sin(now * 0.00035 + 1)) : py;
//       if (first) { lx = tx; ly = ty; first = false; }
//       lx += (tx - lx) * 0.07; ly += (ty - ly) * 0.07;
//       mx += ((idle ? 0 : px / innerWidth - 0.5) - mx) * 0.06;
//       my += ((idle ? 0 : py / innerHeight - 0.5) - my) * 0.06;

//       P.forEach((p, i) => {
//         const n = pl.current[i]; if (!n) return;
//         const v = 8 + 28 * p.d;                                   // px per second: far plates crawl, near plates glide
//         const dist = v * (0.6 * t + (0.4 / W2) * (Math.cos(p.dl) - Math.cos(W2 * t + p.dl)));
//         const span = r.width + 2 * p.w;                           // leaves on the right, re-enters on the left, always off screen
//         const X = ((((p.x / 100) * r.width + dist + p.w) % span) + span) % span - p.w;
//         const ox = mx * p.d * -40, oy = my * p.d * -30;
//         n.style.transform = `translate3d(${(X + ox).toFixed(1)}px,${oy.toFixed(1)}px,0)`;
//         const cx = r.left + X + p.w / 2, cy = r.top + (p.y / 100) * r.height + p.w / p.ar / 2;
//         const k = Math.max(0, Math.min(1, 1 - (Math.hypot(lx - cx, ly - cy) - 50) / 250));
//         n.style.setProperty('--rv', (k * k * (3 - 2 * k)).toFixed(3));
//       });
//       raf = on ? requestAnimationFrame(frame) : 0;
//     };

//     frame(performance.now());           // places everything before the first paint
//     el.classList.add('rdy');
//     if (rm) return;

//     const io = new IntersectionObserver(([e]) => {
//       on = e.isIntersecting; el.classList.toggle('off', !on);
//       if (on && !raf) raf = requestAnimationFrame(frame);
//     });
//     io.observe(el);
//     addEventListener('pointermove', mv, { passive: true });
//     return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('pointermove', mv); };
//   }, []);

//   return (
//     <div ref={box} className="pf" aria-hidden="true">
//       {P.map((p, i) => (
//         <div key={p.n} ref={(e) => { pl.current[i] = e; }} className="pl" style={{
//           '--y': p.y + '%', '--w': p.w + 'px', '--ar': p.ar, '--op': p.op, '--bl': p.bl + 'px',
//           '--t': p.t + 's', '--dl': p.dl + 's', '--dy': p.dy + 'px', '--r': p.r + 'deg', '--bp': p.bp,
//           '--l': `url(/collage/${p.n}-l.jpg)`, '--dk': `url(/collage/${p.n}-d.jpg)`,
//           zIndex: Math.round(p.d * 10),
//         } as CSSProperties}>
//           <div className="dr">
//             <i className="pb" />
//             <i className="pt" />
//             <em>{`‹IMG_${String(i + 1).padStart(2, '0')}›`}</em>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

'use client';
import { useEffect, useRef, type CSSProperties } from 'react';

// Spread across the horizontal band behind the product window at varied depths (d)
// const P = [
//   { n: 'ladies',     x: 2,  y: 8,  w: 165, ar: 0.75,  d: 12.5, op: 0.65, t: 14, dl: -9,  dy: 7, r: 0.6  },
//   { n: 'palms',      x: 11, y: 36, w: 125, ar: 1,     d: 0.35, op: 0.45, t: 18, dl: -6,  dy: 5, r: -0.4 },
//   { n: 'drive',      x: 1,  y: 56, w: 220, ar: 1.6,   d: 0.9,  op: 0.75, t: 12, dl: -4,  dy: 8, r: -0.6 },
//   { n: 'lifeguard',  x: 15, y: 74, w: 150, ar: 1.333, d: 0.5,  op: 0.55, t: 16, dl: -10, dy: 6, r: 0.5  },
//   { n: 'cypress',    x: 24, y: 14, w: 145, ar: 1.6,   d: 0.4,  op: 0.45, t: 19, dl: -3,  dy: 5, r: -0.4 },
//   { n: 'bells',      x: 36, y: 68, w: 160, ar: 1.6,   d: 0.45, op: 0.5,  t: 17, dl: -12, dy: 6, r: 0.5  },
//   { n: 'goldengate', x: 52, y: 12, w: 190, ar: 1.6,   d: 0.5,  op: 0.5,  t: 15, dl: -2,  dy: 6, r: 0.4  },
//   { n: 'halfdome',   x: 74, y: 6,  w: 230, ar: 1.6,   d: 0.85, op: 0.75, t: 13, dl: -8,  dy: 8, r: -0.7 },
//   { n: 'joshua',     x: 86, y: 32, w: 155, ar: 0.8,   d: 0.8,  op: 0.7,  t: 12, dl: -5,  dy: 8, r: 0.8  },
//   { n: 'ferris',     x: 78, y: 58, w: 205, ar: 1.333, d: 0.65, op: 0.65, t: 15, dl: -11, dy: 7, r: -0.6 },
//   { n: 'surf',       x: 91, y: 66, w: 125, ar: 0.75,  d: 0.45, op: 0.5,  t: 17, dl: -7,  dy: 6, r: -0.7 },
//   { n: 'redwood',    x: 82, y: 78, w: 180, ar: 1.6,   d: 0.7,  op: 0.65, t: 14, dl: -1,  dy: 7, r: 0.4  },
//   { n: 'poppies',    x: 64, y: 74, w: 145, ar: 1.333, d: 0.4,  op: 0.45, t: 18, dl: -13, dy: 5, r: 0.5  },
// ];

const P = [
  { n: 'ladies',     x: 2,  y: 6,  w: 300, ar: 0.75,  d: 0.7,  op: 1,    t: 14, dl: -9,  dy: 9,  r: 0.6,  bp: 'right center' },
  { n: 'palms',      x: 11, y: 40, w: 230, ar: 1,     d: 0.35, op: 0.9,  t: 18, dl: -6,  dy: 6,  r: -0.4, bp: 'left center' },
  { n: 'drive',      x: 1,  y: 54, w: 420, ar: 1.6,   d: 0.9,  op: 1,    t: 12, dl: -4,  dy: 9,  r: -0.6, bp: 'left center' },
  { n: 'lifeguard',  x: 15, y: 72, w: 290, ar: 1.333, d: 0.5,  op: 0.95, t: 16, dl: -10, dy: 7,  r: 0.5,  bp: 'right center' },
  { n: 'cypress',    x: 24, y: 12, w: 270, ar: 1.6,   d: 0.4,  op: 0.9,  t: 19, dl: -3,  dy: 6,  r: -0.4, bp: 'right center' },
  { n: 'bells',      x: 36, y: 66, w: 300, ar: 1.6,   d: 0.45, op: 0.92, t: 17, dl: -12, dy: 7,  r: 0.5,  bp: 'right center' },
  { n: 'goldengate', x: 52, y: 8,  w: 340, ar: 1.6,   d: 0.5,  op: 0.92, t: 15, dl: -2,  dy: 7,  r: 0.4,  bp: 'right center' },
  { n: 'halfdome',   x: 74, y: 4,  w: 430, ar: 1.6,   d: 0.85, op: 1,    t: 13, dl: -8,  dy: 9,  r: -0.7, bp: 'right center' },
  { n: 'joshua',     x: 86, y: 30, w: 290, ar: 0.8,   d: 0.8,  op: 1,    t: 12, dl: -5,  dy: 9,  r: 0.8,  bp: 'right center' },
  { n: 'ferris',     x: 78, y: 56, w: 380, ar: 1.333, d: 0.65, op: 1,    t: 15, dl: -11, dy: 8,  r: -0.6, bp: 'right center' },
  { n: 'surf',       x: 91, y: 64, w: 230, ar: 0.75,  d: 0.45, op: 0.92, t: 17, dl: -7,  dy: 6,  r: -0.7, bp: 'left center' },
  { n: 'redwood',    x: 82, y: 76, w: 340, ar: 1.6,   d: 0.7,  op: 1,    t: 14, dl: -1,  dy: 8,  r: 0.4,  bp: 'left center' },
  { n: 'poppies',    x: 64, y: 72, w: 280, ar: 1.333, d: 0.4,  op: 0.9,  t: 18, dl: -13, dy: 6,  r: 0.5,  bp: 'left center' },
];

export default function PlateField() {
  const box = useRef<HTMLDivElement>(null);
  const pl = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    let px = 0, py = 0, mx = 0, my = 0, raf = 0, on = false, seen = -1e9, t0 = 0;

    const mv = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      seen = performance.now();
    };

    const frame = (now: number) => {
      if (!t0) t0 = now;
      const t = rm ? 0 : (now - t0) / 1000;
      const r = el.getBoundingClientRect();
      const idle = now - seen > 2500;

      mx += ((idle ? 0 : px / innerWidth - 0.5) - mx) * 0.05;
      my += ((idle ? 0 : py / innerHeight - 0.5) - my) * 0.05;

      P.forEach((p, i) => {
        const n = pl.current[i];
        if (!n) return;
        // Steady, smooth horizontal drift (nearer = faster, farther = slower)
        const v = 10 + 24 * p.d;
        const dist = v * t;
        const span = r.width + 2 * p.w;
        const X = ((((p.x / 100) * r.width + dist + p.w) % span) + span) % span - p.w;
        const ox = mx * p.d * -35;
        const oy = my * p.d * -25;

        n.style.transform = `translate3d(${(X + ox).toFixed(1)}px, ${oy.toFixed(1)}px, 0)`;
      });

      raf = on ? requestAnimationFrame(frame) : 0;
    };

    frame(performance.now());
    el.classList.add('rdy');
    if (rm) return;

    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      el.classList.toggle('off', !on);
      if (on && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(el);
    addEventListener('pointermove', mv, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener('pointermove', mv);
    };
  }, []);

  return (
    <div ref={box} className="pf" aria-hidden="true">
      {P.map((p, i) => (
        <div
          key={p.n}
          ref={(e) => { pl.current[i] = e; }}
          className="pl"
          style={{
            '--y': p.y + '%',
            '--w': p.w + 'px',
            '--ar': p.ar,
            '--op': p.op,
            '--t': p.t + 's',
            '--dl': p.dl + 's',
            '--dy': p.dy + 'px',
            '--r': p.r + 'deg',
            '--bp': p.bp,
            '--l': `url(/collage/${p.n}-l.jpg)`,
            '--dk': `url(/collage/${p.n}-d.jpg)`,
            zIndex: Math.round(p.d * 10),
          } as CSSProperties}
        >
          <div className="dr">
            <i className="pb" />
          </div>
        </div>
      ))}
    </div>
  );
}
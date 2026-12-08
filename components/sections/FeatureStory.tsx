// 'use client';
// import Link from 'next/link';
// import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

// type Row = { n: number; c: ReactNode; cls?: string };
// const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

// // code lines type themselves one after another (CSS does the typing; n = characters in the line)
// function Lines({ rows }: { rows: Row[] }) {
//   let t = 0.7;
//   return (
//     <>
//       {rows.map((r, i) => {
//         const d = t; t += r.n * 0.034 + 0.2;
//         return <div key={i} className={'ln' + (r.cls ? ' ' + r.cls : '')} style={{ '--n': r.n, '--d': d.toFixed(2) + 's' } as CSSProperties}>{r.c}</div>;
//       })}
//     </>
//   );
// }

// // checklist that resolves line by line; the last one is the bright result
// function List({ items, d0 }: { items: { t: ReactNode; k?: 'kv' | 'done' | 'bad' }[]; d0: number }) {
//   return (
//     <ul className="fs-ck">
//       {items.map((it, i) => (
//         <li key={i} className={it.k} style={{ '--d': (d0 + i * 0.5).toFixed(2) + 's' } as CSSProperties}>{it.t}</li>
//       ))}
//     </ul>
//   );
// }

// function Win({ title, cls, children }: { title: string; cls: string; children: ReactNode }) {
//   return (
//     <div className={'fs-w ' + cls}>
//       <div className="fs-bar"><i /><i /><i /><span>{title}</span></div>
//       <div className="fs-body">{children}</div>
//     </div>
//   );
// }

// export default function FeatureStory() {
//   const root = useRef<HTMLDivElement>(null);
//   const [on, setOn] = useState(true);
//   const ph = (s: string) => <span className="fx-ph">{s}</span>;
//   const raw = (s: string) => <span className="fx-raw">{s}</span>;
//   const tag = (s: string) => <span className="fs-tag">{s}</span>;
//   const cr = <i className="fs-cr" />;

//   const steps = [
//     {
//       i: '01', t: 'Privacy-First by Design', img: 'bells', wa: 'WhoseDev / privacy', wb: 'Protection summary',
//       d: 'Detected sensitive values are masked locally before cloud requests, while you control which model processes the remaining context.',
//       extra: (
//         <div className="fx-box">
//           <span>Local privacy layer: {on ? 'on' : 'off'}</span>
//           <button className="fx-sw" aria-pressed={on} aria-label="Toggle local privacy layer" onClick={() => setOn(!on)}><i /></button>
//         </div>
//       ),
//       a: (
//         <Lines key={on ? 'm' : 'r'} rows={[
//           { n: 29, c: 'const client = createClient({' },
//           { n: 22, c: <>{'  apiKey: '}{on ? ph('<API_KEY_1>') : raw('"sk_live_51Hx…"')},</> },
//           { n: 18, c: <>{'  owner: '}{on ? ph('<EMAIL_1>') : raw('"ada@acme.dev"')}</> },
//           { n: 3, c: <>{'});'}{cr}</> },
//         ]} />
//       ),
//       b: (
//         <>
//           <div className={'fs-hd ' + (on ? 'ok' : 'bad')}>{on ? 'Privacy protected' : 'Privacy off'}</div>
//           <List key={on ? 'm' : 'r'} d0={1.6} items={on ? [
//             { k: 'kv', t: <>apiKey → {ph('<API_KEY_1>')}</> },
//             { k: 'kv', t: <>owner → {ph('<EMAIL_1>')}</> },
//             { k: 'done', t: 'Local masking → selected cloud model' },
//           ] : [
//             { k: 'kv', t: <>apiKey → {raw('"sk_live_51Hx…"')}</> },
//             { k: 'kv', t: <>owner → {raw('"ada@acme.dev"')}</> },
//             { k: 'bad', t: 'Values are sent as written' },
//           ]} />
//         </>
//       ),
//     },
//     {
//       i: '02', t: 'Smart Auto-complete', img: 'drive', wa: 'cart.ts', wb: 'Suggestion', extra: null,
//       d: 'Suggestions that finish the line you are on, drawn from your own code and shown before anything changes.',
//       a: (
//         <Lines rows={[
//           { n: 42, c: 'export function total(items: CartItem[]) {' },
//           { n: 56, c: '  return items.reduce((s, i) => s + i.price * i.qty, 0);', cls: 'ghost' },
//           { n: 1, c: <>{'}'}{cr}</> },
//         ]} />
//       ),
//       b: (
//         <>
//           <div className="fs-hd">From your chosen model</div>
//           <List d0={1.8} items={[
//             { t: 'Reading this file' },
//             { t: 'Matching the CartItem type' },
//             { k: 'done', t: <>Suggestion ready <span className="fs-key">Tab</span> to accept</> },
//           ]} />
//         </>
//       ),
//     },
//     {
//       i: '03', t: 'File-Aware Suggestions', img: 'halfdome', wa: 'project context', wb: 'Context used', extra: null,
//       d: 'Suggestions that understand the files around the one you are editing, so they fit how your project is put together.',
//       a: (
//         <Lines rows={[
//           { n: 12, c: 'frontend/src' },
//           { n: 18, c: <>{'  api/cart.ts '}{tag('read')}</> },
//           { n: 29, c: <>{'  context/CartContext.tsx '}{tag('read')}</> },
//           { n: 32, c: <>{'  features/checkout/Pay.tsx '}{tag('read')}{cr}</> },
//         ]} />
//       ),
//       b: (
//         <>
//           <div className="fs-hd">Context used</div>
//           <List d0={1.8} items={[
//             { t: 'Reading 3 related files' },
//             { t: 'Checking imports and types' },
//             { k: 'done', t: 'Suggestion fits your project' },
//           ]} />
//         </>
//       ),
//     },
//   ];

//   useEffect(() => {
//     const el = root.current!;
//     const rows = Array.from(el.querySelectorAll<HTMLElement>('.fs-r'));
//     if (matchMedia('(prefers-reduced-motion:reduce)').matches) { rows.forEach((r) => r.classList.add('on', 'act')); return; }

//     // a step plays when it comes into view and resets once it is well off screen (the observed row itself never moves)
//     const enter = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('on'); }), { threshold: 0.3 });
//     const leave = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) e.target.classList.remove('on'); }), { rootMargin: '400px 0px' });
//     rows.forEach((r) => { enter.observe(r); leave.observe(r); });

//     // the step nearest the middle of the screen is bright, and its image drifts with the scroll
//     let raf = 0;
//     const tick = () => {
//       raf = 0;
//       const vh = innerHeight; let best = 0, bd = 1e9;
//       rows.forEach((r, i) => {
//         const b = r.getBoundingClientRect(), c = b.top + b.height / 2, d = Math.abs(c - vh / 2);
//         if (d < bd) { bd = d; best = i; }
//         r.style.setProperty('--p', clamp((c - vh / 2) / vh, -1, 1).toFixed(3));
//       });
//       rows.forEach((r, i) => r.classList.toggle('act', i === best));
//     };
//     const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
//     tick(); addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);
//     return () => { cancelAnimationFrame(raf); enter.disconnect(); leave.disconnect(); removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); };
//   }, []);

//   return (
//     <section id="features">
//       <div className="w">
//         <div className="fs" ref={root}>
//           <div className="fs-head">
//             <div className="fx-eye">Built around your workflow.</div>
//             <p className="fs-title" role="heading" aria-level={2}>
//               AI that stays in your flow. <span>Useful intelligence. Relevant project context. The final decision stays with you.</span>
//             </p>
//           </div>

//           {steps.map((s) => (
//             <div key={s.i} className="fs-r" style={{ '--img': `url(/collage/${s.img}-d.jpg)` } as CSSProperties}>
//               <div className="fs-l">
//                 <span className="fs-i">{s.i} / 03</span>
//                 <h3 className="fs-t">{s.t}</h3>
//                 <p className="fs-d">{s.d}</p>
//                 {s.extra}
//               </div>
//               <div className="fs-p">
//                 <div className="fs-bg" />
//                 <Win title={s.wa} cls="fs-wa">{s.a}</Win>
//                 <Win title={s.wb} cls="fs-wb">{s.b}</Win>
//               </div>
//             </div>
//           ))}

//           <Link href="/features" className="fx-more">Explore all features ↗</Link>
//         </div>
//       </div>
//     </section>
//   );
// }

'use client';
import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

// the one background for the whole panel: any file name in /public/collage (without "-d.jpg")
const PANEL = 'halfdome';

type Row = { n: number; c: ReactNode; cls?: string };
const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const ph = (s: string) => <span className="fx-ph">{s}</span>;
const raw = (s: string) => <span className="fx-raw">{s}</span>;
const tag = (s: string) => <span className="fs-tag">{s}</span>;
const cr = <i className="fs-cr" />;

// code lines type themselves one after another (CSS does the typing; n = characters in the line)
function Lines({ rows }: { rows: Row[] }) {
  let t = 0.45;
  return (
    <>
      {rows.map((r, i) => {
        const d = t; t += r.n * 0.034 + 0.2;
        return <div key={i} className={'ln' + (r.cls ? ' ' + r.cls : '')} style={{ '--n': r.n, '--d': d.toFixed(2) + 's' } as CSSProperties}>{r.c}</div>;
      })}
    </>
  );
}

// checklist that resolves line by line; the last one is the bright result
function List({ items, d0 = 1.2 }: { items: { t: ReactNode; k?: 'kv' | 'done' | 'bad' }[]; d0?: number }) {
  return (
    <ul className="fs-ck">
      {items.map((it, i) => (
        <li key={i} className={it.k} style={{ '--d': (d0 + i * 0.5).toFixed(2) + 's' } as CSSProperties}>{it.t}</li>
      ))}
    </ul>
  );
}

function Win({ title, cls, children }: { title: string; cls: string; children: ReactNode }) {
  return (
    <div className={'fs-w ' + cls}>
      <div className="fs-bar"><i /><i /><i /><span>{title}</span></div>
      <div className="fs-body">{children}</div>
    </div>
  );
}

const STEPS = [
  {
    t: 'Privacy-First by Design', wa: 'WhoseDev / privacy', wb: 'Protection summary',
    d: 'Detected sensitive values are masked locally before cloud requests, while you control which model processes the remaining context.',
    a: (on: boolean) => (
      <Lines rows={[
        { n: 29, c: 'const client = createClient({' },
        { n: 22, c: <>{'  apiKey: '}{on ? ph('<API_KEY_1>') : raw('"sk_live_51Hx…"')},</> },
        { n: 18, c: <>{'  owner: '}{on ? ph('<EMAIL_1>') : raw('"ada@acme.dev"')}</> },
        { n: 3, c: <>{'});'}{cr}</> },
      ]} />
    ),
    b: (on: boolean) => (
      <>
        <div className={'fs-hd ' + (on ? 'ok' : 'bad')}>{on ? 'Privacy protected' : 'Privacy off'}</div>
        <List d0={1.4} items={on ? [
          { k: 'kv', t: <>apiKey → {ph('<API_KEY_1>')}</> },
          { k: 'kv', t: <>owner → {ph('<EMAIL_1>')}</> },
          { k: 'done', t: 'Local masking → selected cloud model' },
        ] : [
          { k: 'kv', t: <>apiKey → {raw('"sk_live_51Hx…"')}</> },
          { k: 'kv', t: <>owner → {raw('"ada@acme.dev"')}</> },
          { k: 'bad', t: 'Values are sent as written' },
        ]} />
      </>
    ),
  },
  {
    t: 'Smart Auto-complete', wa: 'cart.ts', wb: 'Suggestion',
    d: 'Suggestions that finish the line you are on, drawn from your own code and shown before anything changes.',
    a: () => (
      <Lines rows={[
        { n: 42, c: 'export function total(items: CartItem[]) {' },
        { n: 56, c: '  return items.reduce((s, i) => s + i.price * i.qty, 0);', cls: 'ghost' },
        { n: 1, c: <>{'}'}{cr}</> },
      ]} />
    ),
    b: () => (
      <>
        <div className="fs-hd">From your chosen model</div>
        <List items={[
          { t: 'Reading this file' },
          { t: 'Matching the CartItem type' },
          { k: 'done', t: <>Suggestion ready <span className="fs-key">Tab</span> to accept</> },
        ]} />
      </>
    ),
  },
  {
    t: 'File-Aware Suggestions', wa: 'project context', wb: 'Context used',
    d: 'Suggestions that understand the files around the one you are editing, so they fit how your project is put together.',
    a: () => (
      <Lines rows={[
        { n: 12, c: 'frontend/src' },
        { n: 18, c: <>{'  api/cart.ts '}{tag('read')}</> },
        { n: 29, c: <>{'  context/CartContext.tsx '}{tag('read')}</> },
        { n: 32, c: <>{'  features/checkout/Pay.tsx '}{tag('read')}{cr}</> },
      ]} />
    ),
    b: () => (
      <>
        <div className="fs-hd">Context used</div>
        <List items={[
          { t: 'Reading 3 related files' },
          { t: 'Checking imports and types' },
          { k: 'done', t: 'Suggestion fits your project' },
        ]} />
      </>
    ),
  },
];

export default function FeatureStory() {
  const root = useRef<HTMLDivElement>(null);
  const [a, setA] = useState(0);
  const [on, setOn] = useState(true);
  const [auto, setAuto] = useState(true);
  const cur = STEPS[a];

  useEffect(() => {
    const el = root.current!;
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) { el.classList.add('on'); return; }

    // plays when it comes into view; resets only once it is well off screen (the observed block itself never moves)
    const enter = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.classList.add('on'); }, { threshold: 0.25 });
    const leave = new IntersectionObserver(([e]) => { if (!e.isIntersecting) el.classList.remove('on'); }, { rootMargin: '400px 0px' });
    enter.observe(el); leave.observe(el);

    // the panel image drifts slowly with the scroll
    let raf = 0;
    const tick = () => {
      raf = 0;
      const b = el.getBoundingClientRect();
      el.style.setProperty('--p', clamp((b.top + b.height / 2 - innerHeight / 2) / innerHeight, -1, 1).toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick(); addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);
    return () => { cancelAnimationFrame(raf); enter.disconnect(); leave.disconnect(); removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); };
  }, []);
// auto-advance through the 3 steps until the person clicks one
useEffect(() => {
  if (!auto || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const id = setTimeout(() => setA((s) => (s + 1) % STEPS.length), 5200);
  return () => clearTimeout(id);
}, [auto, a]);

  return (
    <section id="features">
      <div className="w">
        <div className="fs2" ref={root} style={{ '--img': `url(/collage/${PANEL}-d.jpg)` } as CSSProperties}>
          <div className="fs-l">
            <div className="fs-eye">Built around your workflow.</div>
            <p className="fs-title" role="heading" aria-level={2}>
              AI that stays in your flow. <span>Useful intelligence. Relevant project context. The final decision stays with you.</span>
            </p>

           <ol className="fs-list">
  {STEPS.map((s, i) => (
    <li key={s.t} className={i === a ? 'on' + (auto ? ' run' : '') : i < a ? 'done' : ''}>
      <button onClick={() => setA(i)} aria-expanded={i === a}>
        <span className="fs-n">{i < a ? '✓' : String(i + 1).padStart(2, '0')}</span>
        <span className="fs-t">{s.t}</span>
      </button>
      <div className="fs-x"><p>{s.d}</p></div>
      <i key={a} className="fs-fill" aria-hidden />
    </li>
  ))}
</ol>

            <div className="fs-box">
              <span>Local privacy layer: {on ? 'on' : 'off'}</span>
              <button className="fs-sw" aria-pressed={on} aria-label="Toggle local privacy layer" onClick={() => { setOn(!on); setA(0); }}><i /></button>
            </div>
            <Link href="/features" className="fs-more">Explore all features ↗</Link>
          </div>

          <div className="fs-p">
            <div className="fs-bg" />
            <Win title={cur.wa} cls="fs-wa"><div key={a + (on ? 'm' : 'r')}>{cur.a(on)}</div></Win>
            <Win title={cur.wb} cls="fs-wb"><div key={a + (on ? 'm' : 'r')}>{cur.b(on)}</div></Win>
          </div>
        </div>
      </div>
    </section>
  );
}
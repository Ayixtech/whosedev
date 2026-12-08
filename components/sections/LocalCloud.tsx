// 'use client';
// import Link from 'next/link';
// import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

// const PANEL = 'ladies'; // any file in /public/collage without "-d.jpg"

// type Row = { n: number; c: ReactNode; cls?: string };
// const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
// const cr = <i className="fs-cr" />;

// function Lines({ rows }: { rows: Row[] }) {
//   let t = 0.45;
//   return (
//     <>
//       {rows.map((r, i) => {
//         const d = t;
//         t += r.n * 0.034 + 0.2;
//         return (
//           <div
//             key={i}
//             className={'ln' + (r.cls ? ' ' + r.cls : '')}
//             style={{ '--n': r.n, '--d': d.toFixed(2) + 's' } as CSSProperties}
//           >
//             {r.c}
//           </div>
//         );
//       })}
//     </>
//   );
// }

// function List({ items, d0 = 1.2 }: { items: { t: ReactNode; k?: 'kv' | 'done' | 'bad' }[]; d0?: number }) {
//   return (
//     <ul className="fs-ck">
//       {items.map((it, i) => (
//         <li key={i} className={it.k} style={{ '--d': (d0 + i * 0.45).toFixed(2) + 's' } as CSSProperties}>
//           {it.t}
//         </li>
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

// const STEPS = [
//   {
//     t: 'Install Ollama from your workspace',
//     d: 'Configure the local runtime directly inside WhoseDev so offline inference is ready without leaving your editor.',
//     wa: 'WhoseDev / Offline models',
//     wb: 'Runtime status',
//     a: () => (
//       <Lines rows={[
//         { n: 16, c: <><span className="lc-p">$ </span>ollama install</> },
//         { n: 28, c: 'Fetching local runtime…', cls: 'ghost' },
//         { n: 14, c: <><span className="lc-ok">✓ </span>Ollama ready{cr}</> },
//       ]} />
//     ),
//     b: () => (
//       <>
//         <div className="fs-hd ok">Runtime initialized</div>
//         <List d0={1.3} items={[
//           { k: 'done', t: 'Install Ollama from your workspace' },
//           { t: 'Choose a compatible local model' },
//           { t: 'Continue with supported local workflows' },
//         ]} />
//       </>
//     ),
//   },
//   {
//     t: 'Choose a compatible local model',
//     d: 'Select an installed open-weight model suited to your machine’s memory and task complexity.',
//     wa: 'WhoseDev / Offline models',
//     wb: 'Runtime status',
//     a: () => (
//       <Lines rows={[
//         { n: 14, c: <><span className="lc-ok">✓ </span>Ollama ready</> },
//         { n: 31, c: <><span className="lc-p">Model: </span>compatible local model ▾{cr}</> },
//       ]} />
//     ),
//     b: () => (
//       <>
//         <div className="fs-hd ok">Model selected</div>
//         <List d0={1.1} items={[
//           { k: 'done', t: 'Install Ollama from your workspace' },
//           { k: 'done', t: 'Choose a compatible local model' },
//           { t: 'Continue with supported local workflows' },
//         ]} />
//       </>
//     ),
//   },
//   {
//     t: 'Continue with supported local workflows',
//     d: 'Run completions and inline edits entirely on-device with zero external network calls.',
//     wa: 'WhoseDev / Offline models',
//     wb: 'Runtime status',
//     a: () => (
//       <Lines rows={[
//         { n: 14, c: <><span className="lc-ok">✓ </span>Ollama ready</> },
//         { n: 29, c: <><span className="lc-p">Model: </span><span className="ghost">compatible local model</span></> },
//         { n: 31, c: <>Local inference. Local context.{cr}</> },
//       ]} />
//     ),
//     b: () => (
//       <>
//         <div className="fs-hd ok">Offline mode active</div>
//         <List d0={1.1} items={[
//           { k: 'done', t: 'Install Ollama from your workspace' },
//           { k: 'done', t: 'Choose a compatible local model' },
//           { k: 'done', t: 'Continue with supported local workflows' },
//         ]} />
//       </>
//     ),
//   },
// ];

// export default function LocalCloud() {
//   const root = useRef<HTMLDivElement>(null);
//   const [scene, setScene] = useState(0);
//   const [auto, setAuto] = useState(true);
//   const cur = STEPS[scene];

//   useEffect(() => {
//     const el = root.current!;
//     const rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
//     if (rm) {
//       el.classList.add('on');
//       return;
//     }

//     const enter = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.classList.add('on'); }, { threshold: 0.25 });
//     const leave = new IntersectionObserver(([e]) => { if (!e.isIntersecting) el.classList.remove('on'); }, { rootMargin: '400px 0px' });
//     enter.observe(el);
//     leave.observe(el);

//     let raf = 0;
//     const tick = () => {
//       raf = 0;
//       const b = el.getBoundingClientRect();
//       el.style.setProperty('--p', clamp((b.top + b.height / 2 - innerHeight / 2) / innerHeight, -1, 1).toFixed(3));
//     };
//     const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
//     tick();
//     addEventListener('scroll', onScroll, { passive: true });
//     addEventListener('resize', onScroll);

//     return () => {
//       cancelAnimationFrame(raf);
//       enter.disconnect();
//       leave.disconnect();
//       removeEventListener('scroll', onScroll);
//       removeEventListener('resize', onScroll);
//     };
//   }, []);

//   // Optional gentle auto-advance through the 3 steps until the user clicks one manually
//   useEffect(() => {
//     if (!auto || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
//     const id = setInterval(() => setScene((s) => (s + 1) % STEPS.length), 5200);
//     return () => clearInterval(id);
//   }, [auto]);

//   return (
//     <section id="models">
//       <div className="w">
//         <div className="fs2" ref={root} style={{ '--img': `url(/collage/${PANEL}-d.jpg)` } as CSSProperties}>
//           <div className="fs-l">
//             <div className="fs-eye">Local models with Ollama</div>
//             <p className="fs-title" role="heading" aria-level={2}>
//               Keep the work on your machine.{' '}
//               <span>Set up Ollama, download a compatible model, and bring local AI into your WhoseDev workspace.</span>
//             </p>

//             <ol className="fs-list">
//               {STEPS.map((s, i) => (
//                 <li key={s.t} className={i === scene ? 'on' : i < scene ? 'done' : ''}>
//                   <button
//                     onClick={() => { setAuto(false); setScene(i); }}
//                     aria-expanded={i === scene}
//                   >
//                     <span className="fs-n">{i < scene ? '✓' : String(i + 1).padStart(2, '0')}</span>
//                     <span className="fs-t">{s.t}</span>
//                   </button>
//                   <div className="fs-x"><p>{s.d}</p></div>
//                 </li>
//               ))}
//             </ol>

//             <p className="lc-note">
//               Local inference. Local context. Offline use requires initial setup. Available features and performance depend on the model and your hardware.
//             </p>
//           </div>

//           <div className="fs-p">
//             <div className="fs-bg" />
//             <Win title={cur.wa} cls="fs-wa"><div key={scene}>{cur.a()}</div></Win>
//             <Win title={cur.wb} cls="fs-wb"><div key={scene}>{cur.b()}</div></Win>
//           </div>
//         </div>

//         <div className="lc-cloud">
//           <span className="tag">Optional cloud inference</span>
//           <h2>Protection you can see. Before the request leaves.</h2>
//           <p style={{ margin: '16px 0 0', maxWidth: '38em' }}>
//             When sensitive values are detected, WhoseDev masks them locally and shows a protection summary. The remaining context is sent to your selected cloud provider.
//           </p>
//           <div className="lc-flow">
//             <div className="lc-node"><span className="mono">01</span><h3>Your context</h3><code>apiKey: sk-••••example</code></div>
//             <i className="lc-wire" />
//             <div className="lc-node hot"><span className="mono">02</span><h3>Local masking</h3><code><b>&lt;API_KEY_1&gt;</b></code></div>
//             <i className="lc-wire" />
//             <div className="lc-node"><span className="mono">03</span><h3>Selected cloud model</h3><code>Remaining context</code></div>
//           </div>
//           <div className="lc-two">
//             <p><b>See what was protected.</b> Inspect the types of sensitive values detected in your request.</p>
//             <p><b>See the masking in action.</b> Detected values are replaced with placeholders before cloud inference.</p>
//           </div>
//           <p className="lc-end">
//             Local or cloud, know which path your workflow takes.{' '}
//             <Link href="https://whosedev.com/privacy">Explore our privacy approach ↗</Link>
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }

'use client';
import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

const PANEL = 'ladies'; // any file in /public/collage without "-d.jpg"

type Row = { n: number; c: ReactNode; cls?: string };
const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const cr = <i className="fs-cr" />;

function Lines({ rows }: { rows: Row[] }) {
  let t = 0.45;
  return (
    <>
      {rows.map((r, i) => {
        const d = t;
        t += r.n * 0.034 + 0.2;
        return (
          <div
            key={i}
            className={'ln' + (r.cls ? ' ' + r.cls : '')}
            style={{ '--n': r.n, '--d': d.toFixed(2) + 's' } as CSSProperties}
          >
            {r.c}
          </div>
        );
      })}
    </>
  );
}

function List({ items, d0 = 1.2 }: { items: { t: ReactNode; k?: 'kv' | 'done' | 'bad' }[]; d0?: number }) {
  return (
    <ul className="fs-ck">
      {items.map((it, i) => (
        <li key={i} className={it.k} style={{ '--d': (d0 + i * 0.45).toFixed(2) + 's' } as CSSProperties}>
          {it.t}
        </li>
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
    t: 'Install Ollama from your workspace',
    d: 'Configure the local runtime directly inside WhoseDev so offline inference is ready without leaving your editor.',
    wa: 'WhoseDev / Offline models',
    wb: 'Runtime status',
    a: () => (
      <Lines rows={[
        { n: 16, c: <><span className="lc-p">$ </span>ollama install</> },
        { n: 28, c: 'Fetching local runtime…', cls: 'ghost' },
        { n: 14, c: <><span className="lc-ok">✓ </span>Ollama ready{cr}</> },
      ]} />
    ),
    b: () => (
      <>
        <div className="fs-hd ok">Runtime initialized</div>
        <List d0={1.3} items={[
          { k: 'done', t: 'Install Ollama from your workspace' },
          { t: 'Choose a compatible local model' },
          { t: 'Continue with supported local workflows' },
        ]} />
      </>
    ),
  },
  {
    t: 'Choose a compatible local model',
    d: 'Select an installed open-weight model suited to your machine’s memory and task complexity.',
    wa: 'WhoseDev / Offline models',
    wb: 'Runtime status',
    a: () => (
      <Lines rows={[
        { n: 14, c: <><span className="lc-ok">✓ </span>Ollama ready</> },
        { n: 31, c: <><span className="lc-p">Model: </span>compatible local model ▾{cr}</> },
      ]} />
    ),
    b: () => (
      <>
        <div className="fs-hd ok">Model selected</div>
        <List d0={1.1} items={[
          { k: 'done', t: 'Install Ollama from your workspace' },
          { k: 'done', t: 'Choose a compatible local model' },
          { t: 'Continue with supported local workflows' },
        ]} />
      </>
    ),
  },
  {
    t: 'Continue with supported local workflows',
    d: 'Run completions and inline edits entirely on-device with zero external network calls.',
    wa: 'WhoseDev / Offline models',
    wb: 'Runtime status',
    a: () => (
      <Lines rows={[
        { n: 14, c: <><span className="lc-ok">✓ </span>Ollama ready</> },
        { n: 29, c: <><span className="lc-p">Model: </span><span className="ghost">compatible local model</span></> },
        { n: 31, c: <>Local inference. Local context.{cr}</> },
      ]} />
    ),
    b: () => (
      <>
        <div className="fs-hd ok">Offline mode active</div>
        <List d0={1.1} items={[
          { k: 'done', t: 'Install Ollama from your workspace' },
          { k: 'done', t: 'Choose a compatible local model' },
          { k: 'done', t: 'Continue with supported local workflows' },
        ]} />
      </>
    ),
  },
];

export default function LocalCloud() {
  const root = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState(0);
  const [auto, setAuto] = useState(true);
  const [a, setA] = useState(0);
  const cur = STEPS[scene];

  useEffect(() => {
    const el = root.current!;
    const rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    if (rm) {
      el.classList.add('on');
      return;
    }

    const enter = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.classList.add('on'); }, { threshold: 0.25 });
    const leave = new IntersectionObserver(([e]) => { if (!e.isIntersecting) el.classList.remove('on'); }, { rootMargin: '400px 0px' });
    enter.observe(el);
    leave.observe(el);

    let raf = 0;
    const tick = () => {
      raf = 0;
      const b = el.getBoundingClientRect();
      el.style.setProperty('--p', clamp((b.top + b.height / 2 - innerHeight / 2) / innerHeight, -1, 1).toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(raf);
      enter.disconnect();
      leave.disconnect();
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
    };
  }, []);

// auto-advance effect
useEffect(() => {
  if (!auto || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const id = setTimeout(() => setScene((s) => (s + 1) % STEPS.length), 5200);
  return () => clearTimeout(id);
}, [auto, scene]);

  return (
    <section id="models">
      <div className="w">
        <div className="fs2" ref={root} style={{ '--img': `url(/collage/${PANEL}-d.jpg)` } as CSSProperties}>
          {/* left: image panel with the two windows (unchanged) */}
          <div className="fs-p">
            <div className="fs-bg" />
            <Win title={cur.wa} cls="fs-wa"><div key={scene}>{cur.a()}</div></Win>
            <Win title={cur.wb} cls="fs-wb"><div key={scene}>{cur.b()}</div></Win>
          </div>

          {/* right: restyled text side */}
          <div className="fs-l">
            <div className="fs-eye"><i className="fs-dot" aria-hidden />Local models with Ollama</div>

            <p className="fs-title" role="heading" aria-level={2}>
              Keep the work <em className="fs-mk">on your machine.</em>
              <small className="fs-sub">
                Set up Ollama, download a compatible model, and bring local AI into your WhoseDev workspace.
              </small>
            </p>

            <ol className="fs-list">
              {STEPS.map((s, i) => (
                <li key={s.t} className={i === scene ? 'on' + (auto ? ' run' : '') : i < scene ? 'done' : ''}>
                  <button onClick={() => setScene(i)} aria-expanded={i === scene}>
                    <span className="fs-n">{i < scene ? '✓' : String(i + 1).padStart(2, '0')}</span>
                    <span className="fs-t">{s.t}</span>
                  </button>
                  <div className="fs-x"><p>{s.d}</p></div>
                  <i key={scene} className="fs-fill" aria-hidden />
                </li>
              ))}
            </ol>

            <p className="lc-note">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M6 11h12v9H6zM8 11V8a4 4 0 118 0v3" />
              </svg>
              <span>
                Local inference. Local context. Offline use requires initial setup. Available features and performance depend on the model and your hardware.
              </span>
            </p>
          </div>
        </div>

        {/* optional cloud inference (unchanged) */}
        <div className="lc-cloud">
          <span className="tag">Optional cloud inference</span>
          <h2>Protection you can see. Before the request leaves.</h2>
          <p style={{ margin: '16px 0 0', maxWidth: '38em' }}>
            When sensitive values are detected, WhoseDev masks them locally and shows a protection summary. The remaining context is sent to your selected cloud provider.
          </p>
          <div className="lc-flow">
            <div className="lc-node"><span className="mono">01</span><h3>Your context</h3><code>apiKey: sk-••••example</code></div>
            <i className="lc-wire" />
            <div className="lc-node hot"><span className="mono">02</span><h3>Local masking</h3><code><b>&lt;API_KEY_1&gt;</b></code></div>
            <i className="lc-wire" />
            <div className="lc-node"><span className="mono">03</span><h3>Selected cloud model</h3><code>Remaining context</code></div>
          </div>
          <div className="lc-two">
            <p><b>See what was protected.</b> Inspect the types of sensitive values detected in your request.</p>
            <p><b>See the masking in action.</b> Detected values are replaced with placeholders before cloud inference.</p>
          </div>
          <p className="lc-end">
            Local or cloud, know which path your workflow takes.{' '}
            <Link href="https://whosedev.com/privacy">Explore our privacy approach ↗</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
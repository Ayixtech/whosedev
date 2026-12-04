'use client';
import { useEffect, useRef, useState } from 'react';

const W = [
  ['Plan', 'Give your ideas structure.', 'Explore approaches and break features into clear, manageable steps before you start building.'],
  ['Create', 'Move from thought to code.', 'Generate, explain and refactor code alongside your project. Review the output before putting it to work.'],
  ['Debug', 'Find a way forward.', 'Investigate errors with relevant project context and work through possible fixes with AI.'],
  ['Review', 'Keep the changes in view.', 'Inspect code and review differences so you understand what changed before deciding what to keep.'],
  ['Continue', 'Fit your existing workflow.', 'Work with your project files and Git workflow. Keep your code ready for the next commit.'],
  ['Build', 'Make the next thing real.', 'Explore a prototype, develop a tool or work on your next SaaS idea in an AI-assisted workspace.'],
];
// pixels per second, raise it to scroll faster
const PAUSE = 2.4; // seconds each step stays before the next one jumps up

function Step({ w, i }: { w: string[]; i: number }) {
  return (
    <div className="jst">
      <div className="media">
        <div className={'mesh m' + ((i % 3) + 1)} style={{ filter: `blur(30px) hue-rotate(${i * 14}deg)` }} />
        <div className="fc">
          <div className="fc-h">WhoseDev · {w[0]}</div>
          <div className="fcode">
            <div className="rm">- return &lt;p&gt;Hello&lt;/p&gt;;</div>
            <div className="ad">+ return &lt;YourNextIdea /&gt;;</div>
          </div>
        </div>
      </div>
      <h3>{w[1]}</h3>
      <p>{w[2]}</p>
    </div>
  );
}

export default function Journey() {
  const [a, setA] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const trk = useRef<HTMLDivElement>(null);
  const grp = useRef<HTMLDivElement>(null);
  const y = useRef(0);
  const target = useRef<number | null>(null);
  const hold = useRef(false);
  const seen = useRef(true);

  const jump = (i: number) => {
    const g = grp.current, b = box.current;
    if (!g || !b) return;
    const top = (g.children[i] as HTMLElement).offsetTop;
    if (b.dataset.manual) b.scrollTo({ top, behavior: 'smooth' });
    else target.current = top;
  };

  useEffect(() => {
    const b = box.current!, t = trk.current!, g = grp.current!;
    const kids = Array.from(g.children) as HTMLElement[];
    const pick = (probe: number) => {
      let idx = 0;
      kids.forEach((k, i) => { if (k.offsetTop <= probe) idx = i; });
      setA(idx);
    };

    // reduced motion: no auto-scroll, the box is scrolled by hand
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
      b.dataset.manual = '1';
      const onScroll = () => pick(b.scrollTop + b.clientHeight * 0.35);
      b.addEventListener('scroll', onScroll, { passive: true });
      return () => b.removeEventListener('scroll', onScroll);
    }

   let L = g.offsetHeight, raf = 0, last = performance.now(), lastA = -1, wait = PAUSE; // wait = PAUSE makes the first step jump in straight away

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !seen.current) { y.current = -b.clientHeight; target.current = null; } // replay when it scrolls back into view
      seen.current = e.isIntersecting;
      last = performance.now();
    });
    io.observe(b);
    const ro = new ResizeObserver(() => { L = g.offsetHeight; });
    ro.observe(g);

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (seen.current && L > 0) {
                if (target.current !== null) {
          const d = target.current - y.current;
          if (Math.abs(d) < 0.5) { y.current = target.current; target.current = null; }
          else y.current += d * Math.min(1, dt * 14);
        } else if (!hold.current) {
          wait += dt;
          if (wait >= PAUSE) {
            wait = 0;
            const next = (lastA + 1) % kids.length;
            target.current = next === 0 ? L : kids[next].offsetTop; // after the last step it jumps on to the first again
          }
        }
        if (y.current >= L) y.current -= L;
        t.style.transform = `translate3d(0,${-y.current}px,0)`;

        const probe = (((y.current + b.clientHeight * 0.35) % L) + L) % L;
        let idx = 0;
        kids.forEach((k, i) => { if (k.offsetTop <= probe) idx = i; });
        if (idx !== lastA) { lastA = idx; setA(idx); }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); };
  }, []);

  const pause = (v: boolean) => () => { hold.current = v; };

  return (
    <section className="rv"><div className="w jr">
      <div className="jl">
        <span className="tag">From idea to implementation.</span>
        <h2>Build with momentum. Keep your perspective.</h2>
        <p style={{ margin: '16px 0 26px' }}>Plan, code and work through problems with AI alongside your project. Your judgment stays at the centre.</p>
        <ol>
          {W.map((w, i) => (
            <li
              key={w[0]}
              className={i === a ? 'on' : ''}
              style={{ cursor: 'pointer' }}
              tabIndex={0}
              onClick={() => jump(i)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); jump(i); } }}
            >
              <span className="mono">{String(i + 1).padStart(2, '0')}</span>{w[0]}
            </li>
          ))}
        </ol>
      </div>

      <div className="jr-r">
        <div
          className="jv"
          ref={box}
          onMouseEnter={pause(true)}
          onMouseLeave={pause(false)}
          onTouchStart={pause(true)}
          onTouchEnd={pause(false)}
          onFocus={pause(true)}
          onBlur={pause(false)}
        >
          <div className="jt" ref={trk}>
            <div className="jg" ref={grp}>
              {W.map((w, i) => <Step key={w[0]} w={w} i={i} />)}
            </div>
            <div className="jg jg2" aria-hidden="true">
              {W.map((w, i) => <Step key={w[0]} w={w} i={i} />)}
            </div>
          </div>
        </div>
        <p className="sm">One workspace for the thinking, the code and the changes.</p>
      </div>
    </div></section>
  );
}
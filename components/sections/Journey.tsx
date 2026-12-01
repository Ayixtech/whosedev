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

export default function Journey() {
  const [a, setA] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setA(Number((e.target as HTMLElement).dataset.i)); }), { rootMargin: '-45% 0px -50% 0px' });
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);
  return (
    <section className="rv"><div className="w jr">
      <div className="jl">
        <span className="tag">From idea to implementation.</span>
        <h2>Build with momentum. Keep your perspective.</h2>
        <p style={{ margin: '16px 0 26px' }}>Plan, code and work through problems with AI alongside your project. Your judgment stays at the centre.</p>
        <ol>{W.map((w, i) => <li key={w[0]} className={i === a ? 'on' : ''}><span className="mono">{String(i + 1).padStart(2, '0')}</span>{w[0]}</li>)}</ol>
      </div>
      <div className="jr-r">
        {W.map((w, i) => (
          <div key={w[0]} data-i={i} ref={(el) => { refs.current[i] = el; }} className="stp">
            <div className="media"><div className={'mesh m' + ((i % 3) + 1)} style={{ filter: `blur(30px) hue-rotate(${i * 14}deg)` }} />
              <div className="fc"><div className="fc-h">WhoseDev · {w[0]}</div><div className="fcode"><div className="rm">- return &lt;p&gt;Hello&lt;/p&gt;;</div><div className="ad">+ return &lt;YourNextIdea /&gt;;</div></div></div></div>
            <h3>{w[1]}</h3><p>{w[2]}</p>
          </div>
        ))}
        <p className="sm">One workspace for the thinking, the code and the changes.</p>
      </div>
    </div></section>
  );
}

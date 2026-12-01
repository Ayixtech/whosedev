'use client';
import { useEffect, useState } from 'react';

const Q = [
  ['Sarah Chen', 'Senior Backend Engineer', 'The local-first agent is a game changer. I can work on sensitive code without worrying about data leaving my machine. Finally an AI IDE that respects privacy.'],
  ['Marcus Johnson', 'Full-stack Developer', ''],
  ['Aisha Patel', 'DevOps Engineer', ''],
  ['Elena Rodriguez', 'Tech Lead', ''],
  ['James Okafor', 'Independent Developer', ''],
];
const EMPTY = '[Existing sample quote from the live site goes here]';
const ini = (n: string) => n.split(' ').map((w) => w[0]).join('');

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const t = setTimeout(() => setI((v) => (v + 1) % Q.length), 7000);
    return () => clearTimeout(t);
  }, [i, hold]);
  const q = Q[i];
  return (
    <div className="dp" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="dp-main" key={i}>
        <span className="dp-mark" aria-hidden="true">“</span>
        <blockquote>{q[2] || EMPTY}</blockquote>
        <div className="dp-who"><span className="av">{ini(q[0])}</span><div><b>{q[0]}</b><small>{q[1]}</small></div></div>
      </div>
      <div className="dp-list">
        {Q.map((x, j) => (
          <button key={x[0]} className={i === j ? 'on' : ''} aria-pressed={i === j} onClick={() => setI(j)}>
            <span className="av">{ini(x[0])}</span>
            <span className="dp-t"><b>{x[0]}</b><small>{x[1]}</small></span>
            <span className="dp-bar" />
          </button>
        ))}
      </div>
    </div>
  );
}

'use client';
import { useEffect, useState } from 'react';
import { useIntroDone } from './intro';

const TEXT = 'Build Software that never leave your Machine';

export default function Typed() {
  const ready = useIntroDone();
  const [n, setN] = useState(0);
  const done = n >= TEXT.length;

  useEffect(() => {
    if (!ready) { setN(0); return; }
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) { setN(TEXT.length); return; }
    let i = 0;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      i++;
      setN(i);
      if (i < TEXT.length) t = setTimeout(tick, TEXT[i - 1] === '.' ? 380 : 55 + Math.random() * 40);
    };
    t = setTimeout(tick, 500);
    return () => clearTimeout(t);
  }, [ready]);
  if (!ready) return null;
  return (
    <h2 aria-label={TEXT}>
      <span aria-hidden="true">
        {TEXT.slice(0, n)}
        {ready && !done && <i className="tw-caret" />}
        <span className="tw-ghost">{TEXT.slice(n)}</span>
      </span>
    </h2>
  );
}
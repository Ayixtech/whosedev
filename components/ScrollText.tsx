'use client';
import { useEffect, useRef, useState } from 'react';

export default function ScrollText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(' ');
  const [lit, setLit] = useState(0);
  useEffect(() => {
    const f = () => {
      const el = ref.current;
    if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.9 - r.top) / (innerHeight * 0.55)));
      setLit(Math.round(p * words.length));
    };
    f(); addEventListener('scroll', f, { passive: true }); addEventListener('resize', f);
    return () => { removeEventListener('scroll', f); removeEventListener('resize', f); };
  }, [words.length]);
  return <p ref={ref} className="st-text">{words.map((w, i) => <span key={i} className={i < lit ? 'lit' : ''}>{w} </span>)}</p>;
}

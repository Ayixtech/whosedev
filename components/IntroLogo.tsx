'use client';
import { useEffect, useRef, useState } from 'react';
import { finishIntro, resetIntro, useIntroDone } from './intro';

const WORD = 'WhoseDev';
const TILE_D = 'M24 0H76A24 24 0 0 1 100 24V76A24 24 0 0 1 76 100H24A24 24 0 0 1 0 76V24A24 24 0 0 1 24 0Z';
const GLYPH_D =
  'M15 24.8H22.6Q24.2 24.8 24.2 26.4V50C24.2 58.5 28.5 64.4 34.6 64.4Q36.7 64.4 36.7 62V38C36.7 31 41.5 25 49 24.9H69C82 25 89.2 34 89.2 47C89.2 62 81 74.9 66 74.9H50.6Q48.9 74.9 48.9 73.2V70.5L55.3 61.9Q58.6 59.9 58.8 61L59.1 65.4Q59.3 66.8 61 66.8H67C75 66.8 79.6 60 79.6 49C79.6 40 75 33.4 68 33.4H51Q47 33.4 47 37.6V62Q47 64.5 45.5 66.2L38.3 73.8Q37.2 74.9 35.6 74.9C22 74.9 13.3 66 13.3 50V26.4Q13.3 24.8 15 24.8Z';

const STEPS = ['', 'draw', 'fill', 'type', 'tile', 'shine', 'closing'];

export default function IntroLogo() {
  const done = useIntroDone();
  const [mode, setMode] = useState<'wait' | 'play' | 'skip'>('wait');
  const [run, setRun] = useState(0);
  const [step, setStep] = useState(0);
  const [n, setN] = useState(0);
  const sentinel = useRef<HTMLDivElement>(null);
  const doneRef = useRef(done);
  const away = useRef(false);

  useEffect(() => { doneRef.current = done; }, [done]);

  // reduced motion: skip everything
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
      setMode('skip');
      finishIntro();
    } else {
      setMode('play');
    }
  }, []);

  // the timeline (runs on load, and again on every replay)
  useEffect(() => {
    if (mode !== 'play') return;
    const ts: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, f: () => void) => { ts.push(setTimeout(f, ms)); };
    at(60, () => setStep(1));      // outline draws
    at(1400, () => setStep(2));    // glyph fills
    at(2000, () => setStep(3));    // caret appears
    WORD.split('').forEach((_, i) => at(2400 + i * 90, () => setN(i + 1))); // typing
    at(3400, () => setStep(4));    // tile wipes in
    at(4000, () => setStep(5));    // shine sweep
    at(5000, () => setStep(6));    // collapse
    at(5700, finishIntro);         // release logo morph + typed heading
    return () => ts.forEach(clearTimeout);
  }, [mode, run]);

  // replay when you scroll away from the hero and come back
  useEffect(() => {
    if (mode !== 'play') return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) { away.current = true; return; }
      if (away.current && doneRef.current) {
        setStep(0);
        setN(0);
        setRun((r) => r + 1);
        resetIntro();
      }
      away.current = false;
    });
    io.observe(sentinel.current!);
    return () => io.disconnect();
  }, [mode]);

  const cls = 'il ' + STEPS.slice(1, step + 1).join(' ');

  return (
    <>
      <div ref={sentinel} className="il-sentinel" aria-hidden="true" />
      {!done && mode === 'play' && (
        <div className={cls} onClick={finishIntro} aria-hidden="true">
          <div className="il-row">
            <svg className="il-mark" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="il-grad" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor="#F2059E" />
                  <stop offset="1" stopColor="#998DFF" />
                </linearGradient>
                <linearGradient id="il-sheen" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor="#fff" stopOpacity="0" />
                  <stop offset="0.5" stopColor="#fff" stopOpacity="0.7" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
                <clipPath id="il-clip"><path d={TILE_D} /></clipPath>
              </defs>
              <path className="il-tile" d={TILE_D} fill="url(#il-grad)" />
              <g clipPath="url(#il-clip)">
                <g className="il-shine">
                  <rect x="-60" y="-10" width="40" height="120" fill="url(#il-sheen)" transform="skewX(-18)" />
                </g>
              </g>
              <path className="il-glyph" d={GLYPH_D} />
              <path className="il-stroke" d={GLYPH_D} pathLength={1} />
            </svg>
            <span className="il-word">
              {WORD.slice(0, n)}
              <i className="il-caret" />
              <span className="il-ghost">{WORD.slice(n)}</span>
            </span>
          </div>
        </div>
      )}
    </>
  );
}
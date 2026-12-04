'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const BLOCKS = '.mini>div,.stp,.tc,.plan,.bk-item,.xbar>div,.facts-big>div,.tcard,.hx-row>*,.dsec-cta>*,.two2>div';
const SPLIT = '.dv h1, section h2, .trust-h';
const GROW = [
  { sel: '.dv-win', s0: 0.8, r0: 44, r1: 14 },
  { sel: '.media', s0: 0.9, r0: 40, r1: 8 },
  { sel: '.trust', s0: 0.93, r0: 60, r1: 26 },
  { sel: '.dsec', s0: 0.95, r0: 48, r1: 0 },
];
const PAR: [string, number][] = [['.dv-tile.t1', 0.12], ['.dv-tile.t2', -0.1], ['.dv-tile.t3', 0.18], ['.dv-tile.t4', -0.14], ['.dv-fc1', -0.07], ['.dv-fc2', 0.09], ['.media .fc', 0.12], ['.media .mesh', -0.075], ['.facts-big b', 0.08]];
const TILT = '.dv-stage,.media,.tilt,.mini>div,.tc,.plan,.bk-item,.xbar>div,.tcard';
const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

function splitWords(el: HTMLElement) {
  if (el.dataset.split) return;
  el.dataset.split = '1'; el.classList.add('split');
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const nodes: Text[] = [];
  while (w.nextNode()) nodes.push(w.currentNode as Text);
  let i = 0;
  nodes.forEach((node) => {
    const frag = document.createDocumentFragment();
    (node.textContent ?? '').split(/(\s+)/).forEach((p) => {
      if (!p) return;
      if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
      const s = document.createElement('span'); s.className = 'wd'; s.textContent = p;
      s.style.setProperty('--d', `${Math.min(i++, 26) * 45}ms`); frag.appendChild(s);
    });
    node.replaceWith(frag);
  });
}

export default function Reveal() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const q = <T extends HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));

    const bar = document.createElement('div'); bar.className = 'progress'; document.body.appendChild(bar);

    const splits = q(SPLIT); splits.forEach(splitWords);
    const blocks = q(BLOCKS);
    blocks.forEach((el) => {
      el.classList.add('rv');
      const i = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
      el.style.transitionDelay = `${Math.min(i, 4) * 90}ms`;
    });
    // replays every time it enters or leaves the screen
    // const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('in', e.isIntersecting)), { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    // [...q('.rv'), ...splits, ...q('[data-fx]')].forEach((el) => io.observe(el));
    // replays every time it enters or leaves the screen.
// when it leaves through the top it slides away upward ("up"), so the reset never pushes it back into view
const io = new IntersectionObserver((es) => es.forEach((e) => {
  const t = e.target;
  if (e.isIntersecting) { t.classList.add('in'); t.classList.remove('up'); }
  else { t.classList.remove('in'); t.classList.toggle('up', e.boundingClientRect.top < innerHeight / 2); }
}), { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
[...q('.rv'), ...splits, ...q('[data-fx]')].forEach((el) => io.observe(el));

    const grows = GROW.flatMap((g) => q(g.sel).map((el) => ({ el, ...g })));
    const par = [...PAR.flatMap(([s, k]) => q(s).map((el) => [el, k] as [HTMLElement, number])), ...q('[data-par]').map((el) => [el, parseFloat(el.dataset.par || '0.1')] as [HTMLElement, number])];
    let raf = 0;
    const tick = () => {
      raf = 0; const vh = innerHeight, h = document.documentElement;
      bar.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - vh || 1)})`;
      grows.forEach(({ el, s0, r0, r1 }) => {
        const r = el.getBoundingClientRect(); const p = clamp((vh * 0.95 - r.top) / (vh * 0.75)); const e = 1 - Math.pow(1 - p, 3);
        el.style.scale = String(s0 + (1 - s0) * e); el.style.borderRadius = `${r0 + (r1 - r0) * e}px`;
      });
      par.forEach(([el, k]) => { const r = el.getBoundingClientRect(); el.style.translate = `0 ${((r.top + r.height / 2 - vh / 2) / vh) * k * -400}px`; });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick(); addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);

    // hover: lean toward the cursor, images pop out, small cards shake once
    let cur: HTMLElement | null = null;
    const reset = (t: HTMLElement) => { t.style.transform = ''; t.classList.remove('tilting'); };
    const mv = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const t = (e.target as HTMLElement).closest<HTMLElement>(TILT);
      if (cur && cur !== t) { reset(cur); cur = null; }
      if (!t) return;
      const big = t.matches('.dv-stage,.media');
      if (cur !== t) {
        cur = t;
        if (!big) t.animate([{ translate: '0 0', rotate: '0deg' }, { translate: '-5px 1px', rotate: '-1.4deg' }, { translate: '5px -1px', rotate: '1.4deg' }, { translate: '-3px 0', rotate: '-.8deg' }, { translate: '3px 0', rotate: '.8deg' }, { translate: '0 0', rotate: '0deg' }], { duration: 480, easing: 'ease-in-out' });
      }
      const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      t.style.setProperty('--mx', x * 100 + '%'); t.style.setProperty('--my', y * 100 + '%');
      t.style.transform = big
        ? `perspective(1400px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 7}deg)`
        : `perspective(800px) rotateX(${(0.5 - y) * 12}deg) rotateY(${(x - 0.5) * 14}deg) scale(1.025)`;
      t.classList.add('tilting');
    };
    const lv = () => { if (cur) { reset(cur); cur = null; } };
    addEventListener('pointermove', mv); document.addEventListener('pointerleave', lv);

    return () => { io.disconnect(); bar.remove(); removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); removeEventListener('pointermove', mv); document.removeEventListener('pointerleave', lv); };
  }, [path]);
  return null;
}
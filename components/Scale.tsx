'use client';
import { useEffect } from 'react';

const BASE = 1100; // the width the desktop layout is drawn at; screens narrower than this are shrunk to fit

export default function Scale() {
  useEffect(() => {
    const el = document.querySelector<HTMLElement>('.page-main');
    if (!el) return;
    const f = () => {
      const z = Math.min(1, innerWidth / BASE);
      el.style.zoom = z < 1 ? String(z) : '';
      document.documentElement.style.setProperty('--vw', innerWidth / z + 'px');
      document.documentElement.style.setProperty('--z', String(z));
    };
    f(); addEventListener('resize', f);
    return () => { removeEventListener('resize', f); el.style.zoom = ''; };
  }, []);
  return null;
}
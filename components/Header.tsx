'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const links = [['Home', '/'], ['Tools', '/more'], ['Resources', '/#faq'], ['Community', '/#community'], ['About', '/about']];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [clicked, setClicked] = useState<string | null>(null);
  const [away, setAway] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [z, setZ] = useState(1); // >1 only on real phones: cancels the page shrink for the header

  useEffect(() => { setClicked(null); setOpen(false); }, [path]);

  useEffect(() => {
    const f = () => {
      const short = Math.min(screen.width, screen.height), long = Math.max(screen.width, screen.height);
      const vis = matchMedia('(orientation:landscape)').matches ? long : short;
      setZ(short < 600 ? 1100 / vis : 1);
    };
    f(); addEventListener('resize', f); addEventListener('orientationchange', f);
    return () => { removeEventListener('resize', f); removeEventListener('orientationchange', f); };
  }, []);

  useEffect(() => {
    let last = scrollY;
    const on = () => {
      const y = scrollY, d = y - last;
      setStuck(y > 12);
      if (y < 90) { setAway(false); last = y; }
      else if (d > 8) { setAway(true); setOpen(false); last = y; }
      else if (d < -8) { setAway(false); last = y; }
    };
    on(); addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);

  const cur = path === '/' ? 'Home' : path === '/more' ? 'Tools' : path === '/about' ? 'About' : '';
  const active = clicked ?? cur;
  return (
    <header className={'hdr' + (z > 1 ? ' m' : '') + (open ? ' open' : '') + (away ? ' away' : '') + (stuck ? ' stuck' : '')} style={z > 1 ? { zoom: z } : undefined}>
      <div className="hdr-in">
        <Link className="brand" href="/">
          <svg width="28" height="22" viewBox="0 0 28 22" aria-hidden="true"><path d="M2 3 L8 19 L14 8 L20 19 L26 3" fill="none" stroke="#6d4fe8" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          WhoseDev
        </Link>
        <nav className="hnav" aria-label="Main">
          {links.map(([l, h]) => (
            <Link key={l} href={h} className={active === l ? 'on' : ''} onClick={() => { setClicked(l); setOpen(false); }}>{l}</Link>
          ))}
        </nav>
        <Link className="gs" href="/signin">Get Started <span aria-hidden="true">→</span></Link>
        <button className="hmb" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
      </div>
    </header>
  );
}
import Link from 'next/link';

const S = 'https://whosedev.com';
const COLS: [string, [string, string][]][] = [
  ['Product', [['Pricing', '/pricing'], ['Agents', S + '/agents'], ['Downloads', S + '/download']]],
  ['Resources', [['Docs', S + '/docs'], ['Report an issue', 'https://github.com/anotiai/whosedev-issue-tracker/issues/new/choose'], ['Changelog', S + '/changelog'], ['Status', S + '/status']]],
  ['Company', [['About', '/about'], ['Contact us', S + '/contact'], ['AnotiAI', '#'], ['Careers', S + '/careers']]],
  ['Legal', [['Terms of service', S + '/terms'], ['Security', S + '/security'], ['Privacy policy', S + '/privacy']]],
];
const SOC: [string, string][] = [['LinkedIn', 'https://www.linkedin.com/company/whosedev'], ['GitHub', 'https://github.com/anotiai'], ['X', 'https://x.com/use_whosedev'], ['Reddit', 'https://www.reddit.com/r/whosedev/']];

const A = ({ h, children }: { h: string; children: React.ReactNode }) =>
  h.startsWith('/') ? <Link href={h}>{children}</Link> : <a href={h}>{children}</a>;

export default function Footer() {
  return (
    <footer className="ft2">
      <div className="w">
        <div className="ft2-g">
          <div className="ft2-b">
            <Link className="brand" href="/">
              <svg width="28" height="22" viewBox="0 0 28 22" aria-hidden="true"><path d="M2 3 L8 19 L14 8 L20 19 L26 3" fill="none" stroke="#6d4fe8" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              WhoseDev
            </Link>
            <p>Private AI code editor.<br />Local AI agent.</p>
            <div className="ft2-s">{SOC.map(([n, h]) => <a key={n} href={h}>{n}</a>)}</div>
          </div>
          {COLS.map(([t, ls]) => (
            <div key={t}>
              <h4>{t}</h4>
              <ul>
                {ls.map(([n, h]) => <li key={n}><A h={h}>{n}</A></li>)}
                {t === 'Resources' && <li>Community: <a href="https://www.reddit.com/r/whosedev/">Reddit</a>, <a href="https://x.com/use_whosedev">X</a></li>}
              </ul>
            </div>
          ))}
        </div>
        <div className="ft2-bt">
          <span>WhoseDev © 2026 All Rights Reserved</span>
          <span>English · Español · Français · 中文 · हिन्दी · العربية · Português</span>
        </div>
      </div>
      <div className="ft2-mark" aria-hidden="true">WhoseDev</div>
    </footer>
  );
}
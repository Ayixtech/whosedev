import type { ReactNode } from 'react';
import ScrollText from '../ScrollText';

const ico = (d: ReactNode) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
);

const M: { icon: ReactNode; t: string; d?: string; chips?: string[]; k: string }[] = [
  { k: 'On your machine', t: 'Local when you choose.', d: 'Run compatible Ollama models on your machine, keeping supported local inference and its source context on your device.',
    icon: ico(<><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></>) },
  { k: 'Before it leaves', t: 'Mask before sharing.', d: 'Detected sensitive values are masked locally before cloud requests. Your selected provider receives the remaining context.',
    icon: ico(<><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></>) },
  { k: 'You decide', t: 'Stay in the decision.', d: 'Choose your model, inspect the protection summary, and review proposed code changes before accepting them.',
    icon: ico(<><circle cx="6" cy="6" r="2.2" /><circle cx="6" cy="18" r="2.2" /><circle cx="18" cy="12" r="2.2" /><path d="M6 8.2v7.6M8.2 6H12a3 3 0 013 3v.8M8.2 18H12a3 3 0 003-3v-.8" /></>) },
  { k: 'Your stack', t: 'Built around familiar tools', chips: ['Ollama', 'TypeScript', 'Python', 'JavaScript', 'Git'],
    icon: ico(<><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></>) },
];

export default function Intro() {
  return (
    <section className="rv"><div className="w">
      <span className="tag">Privacy, built into the workflow</span>
      <ScrollText text="Keep your ideas close. Build on your terms. Choose where your AI runs. Understand what gets shared. Keep the important decisions in your hands." />
      <div className="mini">
        {M.map((m, i) => (
          <div key={m.t}>
            <div className="mn-top"><span className="mn-ico">{m.icon}</span><span className="mn-idx">{String(i + 1).padStart(2, '0')}</span></div>
            <div>
              <span className="mn-k">{m.k}</span>
              <h3>{m.t}</h3>
              {m.d && <p>{m.d}</p>}
              {m.chips && <div className="mn-chips">{m.chips.map((c) => <span key={c}>{c}</span>)}</div>}
            </div>
          </div>
        ))}
      </div>
    </div></section>
  );
}
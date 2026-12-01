'use client';
import { useState } from 'react';

const Q = [
  'What is WhoseDev?',
  'Can I start for free?',
  'Which programming languages are supported?',
  'Can I use WhoseDev offline?',
  'What leaves my device with a cloud model?',
  'Can I use WhoseDev with my team?',
];
const A = '[Existing answer from the live site goes here]'; // paste each real answer here
const TECH = ['Mistral', 'AWS', 'Hugging Face', 'FastAPI', 'Redis', 'React', 'OpenAI', 'DeepSeek', 'Flutter', 'Z.AI', 'KIMI'];

export default function Faq() {
  const [o, setO] = useState<number | null>(0);
  return (
    <section className="rv tint" id="faq"><div className="w">
      <div className="fq">
        <div className="fq-l">
          <p className="eye">Before you get started.</p>
          <h2>Good questions. Straight answers.</h2>
          <p style={{ marginTop: 16 }}>A little clarity before your next project.</p>
        </div>
        <div className="fq-r">
          {Q.map((q, i) => (
            <div key={q} className={'fq-i' + (o === i ? ' on' : '')}>
              <button aria-expanded={o === i} onClick={() => setO(o === i ? null : i)}>
                <span className="fq-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="fq-q">{q}</span>
                <span className="fq-x" aria-hidden="true" />
              </button>
              <div className="fq-a"><p>{A}</p></div>
            </div>
          ))}
        </div>
      </div>

      <div className="tk">
        <p className="eye">The technology behind WhoseDev</p>
        <h2>Familiar foundations. New possibilities.</h2>
        <p style={{ margin: '14px 0 34px' }}>Frameworks, infrastructure and AI. Part of the way we build.</p>
        <div className="mq" aria-label={TECH.join(', ')}>
          <div className="mq-t">{[...TECH, ...TECH].map((t, i) => <span key={i} aria-hidden={i >= TECH.length}>{t}</span>)}</div>
        </div>
      </div>
    </div></section>
  );
}
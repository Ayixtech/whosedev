'use client';
import { useState } from 'react';

const FAQ = [
  { q: 'What is WhoseDev?', a: 'PASTE THE EXISTING ANSWER', img: 'bells' },
  { q: 'Can I start for free?', a: 'PASTE THE EXISTING ANSWER', img: 'drive' },
  { q: 'Which programming languages are supported?', a: 'PASTE THE EXISTING ANSWER', img: 'halfdome' },
  { q: 'Can I use WhoseDev offline?', a: 'PASTE THE EXISTING ANSWER', img: 'cypress' },
  { q: 'What leaves my device with a cloud model?', a: 'PASTE THE EXISTING ANSWER', img: 'goldengate' },
  { q: 'Can I use WhoseDev with my team?', a: 'PASTE THE EXISTING ANSWER', img: 'ferris' },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="wq">
      <header className="wq-head">
  <span className="wq-pill"><i aria-hidden />{FAQ.length} quick answers</span>
  <h3>
    Wondering <span className="wq-mark">how it works?</span>
  </h3>
  <p>Everything people ask before their first project, answered in a few lines.</p>
  <span className="wq-q-big" aria-hidden>?</span>
</header>
      <div className="wq-grid">
        {FAQ.map((f, k) => {
          const on = open === k;
          return (
            <div key={f.q} className={'wq-card' + (on ? ' on' : '')}>
              <button
                id={`wq-b${k}`}
                className="wq-btn"
                aria-expanded={on}
                aria-controls={`wq-p${k}`}
                onClick={() => setOpen(on ? null : k)}
              >
                <span className="wq-k">{String(k + 1).padStart(2, '0')}</span>
                <span className="wq-q">{f.q}</span>
                <span className="wq-ico" aria-hidden><i /><i /></span>
              </button>
              <div id={`wq-p${k}`} role="region" aria-labelledby={`wq-b${k}`} className="wq-ans">
                <div className="wq-in">
                  <p>{f.a}</p>
                </div>
              </div>
              <span className="wq-img" aria-hidden style={{ backgroundImage: `url(/collage/${f.img}-d.jpg)` }} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
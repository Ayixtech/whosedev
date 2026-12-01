'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type L = { p?: string; t: string; k: 'cmd' | 'ok' | 'dim' };
const FILE = 'WhoseDev / Offline models';
const SCENES: { step: string; lines: L[] }[] = [
  { step: 'Install Ollama from your workspace', lines: [{ p: '$ ', t: 'ollama install', k: 'cmd' }, { t: 'Ollama ready', k: 'ok' }] },
  { step: 'Choose a compatible local model', lines: [{ t: 'Ollama ready', k: 'ok' }, { p: 'Model: ', t: 'compatible local model ▾', k: 'cmd' }] },
  { step: 'Continue with supported local workflows', lines: [{ t: 'Ollama ready', k: 'ok' }, { p: 'Model: ', t: 'compatible local model', k: 'dim' }, { t: 'Local inference. Local context.', k: 'cmd' }] },
];
type Row = L & { s: string };

export default function LocalCloud() {
  const [scene, setScene] = useState(0);
  const [rows, setRows] = useState<Row[]>([]);
  const [typing, setTyping] = useState(-1);

  useEffect(() => {
    let dead = false;
    const rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const lines = SCENES[scene].lines;
    setRows([]); setTyping(-1);
    (async () => {
      for (let i = 0; i < lines.length; i++) {
        const l = lines[i];
        if (rm || l.k !== 'cmd') {
          await wait(rm ? 0 : 450); if (dead) return;
          setRows((r) => [...r, { ...l, s: l.t }]); continue;
        }
        setRows((r) => [...r, { ...l, s: '' }]); setTyping(i);
        for (let c = 1; c <= l.t.length; c++) {
          await wait(55); if (dead) return;
          setRows((r) => r.map((x, j) => (j === i ? { ...x, s: l.t.slice(0, c) } : x)));
        }
        setTyping(-1); await wait(250); if (dead) return;
      }
      await wait(3600); if (dead) return;
      setScene((s) => (s + 1) % SCENES.length);
    })();
    return () => { dead = true; };
  }, [scene]);

  return (
    <section className="rv" id="models"><div className="w">
      <div className="lc">
        <div className="lc-l">
          <p className="fx-eye">Local models with Ollama</p>
          <h2 className="fx-title">Keep the work on your machine. <span>Set up Ollama, download a compatible model, and bring local AI into your WhoseDev workspace.</span></h2>
          <ol className="lc-steps">
            {SCENES.map((s, i) => (
              <li key={s.step} className={i === scene ? 'on' : i < scene ? 'done' : ''}>
                <button onClick={() => setScene(i)}><span className="lc-n">{i < scene ? '✓' : i + 1}</span>{s.step}</button>
              </li>
            ))}
          </ol>
          <p className="lc-note">Local inference. Local context. Offline use requires initial setup. Available features and performance depend on the model and your hardware.</p>
        </div>

        <div className="lc-frame media">
          <div className="mesh m3" />
          <div className="fx-win lc-term">
            <div className="fx-bar"><i /><i /><i /><span>{FILE}</span></div>
            <div className="fx-body lc-body">
              {rows.map((r, i) => (
                <div key={i} className={'lc-' + r.k}>
                  {r.k === 'ok' && <em>✓ </em>}{r.p && <span className="lc-p">{r.p}</span>}{r.s}{typing === i && <span className="lc-caret" />}
                </div>
              ))}
              {typing === -1 && rows.length > 0 && <span className="lc-caret" />}
            </div>
          </div>
          <div className="fx-win lc-log">
            {SCENES.map((s, i) => (
              <div key={s.step} className={i < scene ? 'ok' : i === scene ? 'cur' : ''}><em>{i < scene ? '✓' : '›'}</em> {s.step}</div>
            ))}
          </div>
        </div>
      </div>

      <div className="lc-cloud">
        <span className="tag">Optional cloud inference</span>
        <h2>Protection you can see. Before the request leaves.</h2>
        <p style={{ margin: '16px 0 0', maxWidth: '38em' }}>When sensitive values are detected, WhoseDev masks them locally and shows a protection summary. The remaining context is sent to your selected cloud provider.</p>
        <div className="lc-flow">
          <div className="lc-node"><span className="mono">01</span><h3>Your context</h3><code>apiKey: sk-••••example</code></div>
          <i className="lc-wire" />
          <div className="lc-node hot"><span className="mono">02</span><h3>Local masking</h3><code><b>&lt;API_KEY_1&gt;</b></code></div>
          <i className="lc-wire" />
          <div className="lc-node"><span className="mono">03</span><h3>Selected cloud model</h3><code>Remaining context</code></div>
        </div>
        <div className="lc-two">
          <p><b>See what was protected.</b> Inspect the types of sensitive values detected in your request.</p>
          <p><b>See the masking in action.</b> Detected values are replaced with placeholders before cloud inference.</p>
        </div>
        <p className="lc-end">Local or cloud, know which path your workflow takes. <Link href="https://whosedev.com/privacy">Explore our privacy approach ↗</Link></p>
      </div>
    </div></section>
  );
}
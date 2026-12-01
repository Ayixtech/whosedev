import type { CSSProperties, ReactNode } from 'react';

export type Item = [string, string, string?];
export type Block = {
  eyebrow?: string; title?: string; paras?: string[]; items?: Item[]; numbered?: boolean; cols?: number;
  code?: [string, string][]; after?: string[]; callout?: [string, string]; lists?: [string, string[]][];
  stat?: [string, string, string]; note?: string; flow?: boolean;
};

const P = ({ t }: { t: string }) => (t.startsWith('* ') ? <p className="bk-strong">{t.slice(2)}</p> : <p>{t}</p>);

export function PageHero({ eyebrow, title, paras, children }: { eyebrow: string; title: string; paras: string[]; children?: ReactNode }) {
  return (
    <div className="w phero">
      <p className="sm">{eyebrow}</p>
      <h1>{title}</h1>
      <div className="phero-p">{paras.map((p) => <P key={p} t={p} />)}</div>
      {children}
    </div>
  );
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        const wide = i % 2 === 1;
        return (
          <section key={i} className="rv">
            <div className={'w bk ' + (wide ? 'bk-wide' : '')}>
              <div className="bk-head">
                {b.eyebrow && <p className="sm">{b.eyebrow}</p>}
                {b.title && <h2>{b.title}</h2>}
                {b.paras?.map((p) => <P key={p} t={p} />)}
                {b.code && <div className="bk-code">{b.code.map(([l, c]) => <div key={l}><small>{l}</small><pre>{c}</pre></div>)}</div>}
                {b.after?.map((p) => <P key={p} t={p} />)}
                {b.callout && <div className="bk-call"><h3>{b.callout[0]}</h3><p>{b.callout[1]}</p></div>}
                {b.stat && <div className="bk-stat"><b>{b.stat[0]}</b><span>{b.stat[1]}</span><p className="sm">{b.stat[2]}</p></div>}
              </div>
              {(b.items || b.lists || b.note) && (
                <div className="bk-body">
                  {b.items && (
                    <div className={'bk-items' + (b.flow ? ' flow-v' : '')} style={{ '--c': b.cols ?? (wide ? 3 : 1) } as CSSProperties}>
                      {b.items.map(([t, x, tag], j) => (
                        <div key={t} className="bk-item">
                          {(b.numbered || tag) && <span className="mono bk-n">{tag ?? String(j + 1).padStart(2, '0')}</span>}
                          <h3>{t}</h3>{x && <p>{x}</p>}
                        </div>
                      ))}
                    </div>
                  )}
                  {b.lists && <div className="bk-items" style={{ '--c': 2 } as CSSProperties}>{b.lists.map(([t, ls]) => <div key={t} className="bk-item"><h3>{t}</h3><ul>{ls.map((l) => <li key={l}>{l}</li>)}</ul></div>)}</div>}
                  {b.note && <p className="sm bk-note">{b.note}</p>}
                </div>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
}

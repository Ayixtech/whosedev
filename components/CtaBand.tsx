export default function CtaBand({ title, text, a, b }: { title: string; text?: string; a: [string, string]; b: [string, string] }) {
  return (
    <section className="rv"><div className="w">
      <h2>{title}</h2>{text && <p style={{ marginTop: 16, maxWidth: '36em' }}>{text}</p>}
      <div className="cta" style={{ marginTop: 28 }}><a className="btn p" href={a[1]}>{a[0]}</a><a className="btn" href={b[1]}>{b[0]}</a></div>
    </div></section>
  );
}

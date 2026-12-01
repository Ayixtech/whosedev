const S: [string, string, string][] = [
  ['Open your workspace.', 'Bring your project into WhoseDev and keep your files close to the work.', 'M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z'],
  ['Choose your AI.', 'Use a compatible local model or select a cloud model. Detected sensitive values are masked before cloud requests.', 'M6 6h12v12H6zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4'],
  ['Review the changes.', 'Inspect proposed edits, ask follow-up questions, and decide which changes to accept.', 'M8 3v18M16 3v18M3 8h5M16 16h5M3 16h5M16 8h5'],
  ['Make it your own.', 'Continue in your workspace, commit with Git, or export your work when you are ready.', 'M3 12h6M15 12h6M12 15a3 3 0 100-6 3 3 0 000 6z'],
];

export default function GettingStarted() {
  return (
    <section className="rv tint" id="demo"><div className="w">
      <p className="eye">From idea to your next commit</p>
      <h2>Find your flow. Keep the final say.</h2>
      <p style={{ marginTop: 16, maxWidth: '36em' }}>A familiar development workflow, with AI alongside you. Open, build, review, and keep moving.</p>

      <div className="wk">
        <i className="wk-line" aria-hidden="true" />
        {S.map(([t, d, p], i) => (
          <div key={t} className="wk-s" style={{ ['--i' as string]: i } as React.CSSProperties}>
            <div className="wk-node">
              <span className="wk-ico"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={p} /></svg></span>
              <span className="wk-n">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
        ))}
      </div>
    </div></section>
  );
}

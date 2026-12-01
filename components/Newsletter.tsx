'use client';
export default function Newsletter() {
  return (
    <section className="rv"><div className="w">
      <p>Stay connected</p><h2 style={{ marginTop: 12 }}>Good things. Straight to your inbox.</h2>
      <p style={{ marginTop: 14, maxWidth: '34em' }}>Follow the next chapter of WhoseDev. Get product updates, useful resources, and news from the team.</p>
      <form className="news" onSubmit={(e) => e.preventDefault()}><input type="email" placeholder="Your email address" aria-label="Your email address" /><button className="btn p">Subscribe</button></form>
      <p className="sm">By subscribing, you agree to our <a className="ul" style={{ color: 'var(--tx)' }} href="https://whosedev.com/privacy">privacy policy</a>.</p>
    </div></section>
  );
}

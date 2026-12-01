'use client';

export default function Contact() {
  return (
    <section className="rv tint" id="community"><div className="w">
      <div className="ct">
        <div className="ct-l">
          <p className="eye">A conversation starts here</p>
          <h2>Let’s talk about what’s next.</h2>
          <p style={{ margin: '18px 0 22px', maxWidth: '30em' }}>A question about WhoseDev, a partnership, or a team rollout? Tell us what you have in mind.</p>
          <p className="sm">Found something we can improve? <a className="ul" href="https://github.com/anotiai/whosedev-issue-tracker/issues/new/choose">Report a bug ↗</a></p>
        </div>
        <form className="ct-f" onSubmit={(e) => e.preventDefault()}>
          <h3>Send us a message</h3>
          <p className="sm">A little context helps us help you.</p>
          <div className="ct-row">
            <input placeholder="Your name" aria-label="Your name" />
            <input type="email" placeholder="Email address" aria-label="Email address" />
          </div>
          <select aria-label="What can we help with?"><option>General question</option><option>Sales</option><option>Partnership</option><option>Account help</option></select>
          <textarea rows={5} placeholder="Your message" aria-label="Your message" />
          <p className="sm">Please leave out passwords and API keys.</p>
          <button className="btn p" style={{ justifySelf: 'start' }}>Send message <span aria-hidden="true">↗</span></button>
        </form>
      </div>

      <div className="nl">
        <p className="eye">Stay connected</p>
        <h2>Good things. Straight to your inbox.</h2>
        <p style={{ margin: '14px 0 28px', maxWidth: '34em' }}>Follow the next chapter of WhoseDev. Get product updates, useful resources, and news from the team.</p>
        <form className="nl-f" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Your email address" aria-label="Your email address" />
          <button className="btn p">Subscribe <span aria-hidden="true">↗</span></button>
        </form>
        <p className="sm" style={{ marginTop: 14 }}>By subscribing, you agree to our <a className="ul" href="https://whosedev.com/privacy">privacy policy</a>.</p>
      </div>
    </div></section>
  );
}
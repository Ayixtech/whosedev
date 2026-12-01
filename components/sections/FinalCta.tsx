import Testimonials from '../Testimonials';

export default function FinalCta() {
  return (
    <section className="dsec" id="cta"><div className="mesh dk" /><div className="dsec-ring" aria-hidden="true" />
      <div className="w dsec-in">
        <span className="tag">Developer perspectives</span>
        <h2>A different way to feel about your editor.</h2>
        <p style={{ margin: '14px 0 6px', maxWidth: '36em' }}>The workspace is personal. So is the way you build. Here’s a closer look at the developer experience.</p>
        <p className="sm mono" style={{ marginBottom: 44 }}>Sample testimonials · Design preview</p>
        <Testimonials />

        <div className="dcta">
          <span className="tag">Your next workspace</span>
          <h2>Your code. Your agent. Your next great idea.</h2>
          <p>Build with a private AI code editor and local AI agents. Choose local models or connect to the cloud, with more control over how you work.</p>
          <a className="btn p inv" href="https://whosedev.com/download">Download WhoseDev <span aria-hidden="true">↗</span></a>
          <div className="dcta-c"><span>✓ Local AI with Ollama</span><span>✓ Optional cloud models</span><span>Choose your platform on the download page.</span></div>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from 'next';
import Newsletter from '../../components/Newsletter';

export const metadata: Metadata = { title: 'WhoseDev | Pricing', description: 'Choose the WhoseDev plan that fits your workflow.' };

const plans = ['Personal', 'Studio', 'Enterprise'];
const faq = ['Do different AI models burn through credit at unique rates?', 'What happens when my current usage balance is fully depleted?', 'How can I optimize my credit usage to make it last longer?', 'Will credits be deducted if an AI request fails unexpectedly?', 'Am I eligible to request a subscription refund?'];
const pay = ['PayPal', 'Mastercard', 'Visa', 'American Express', 'Discover'];

export default function Pricing() {
  return (
    <>
      <div className="w phero">
        <h1>Flexible plans. Pay for what you need.</h1>
        <div className="phero-p"><p>Start with WhoseDev for free and scale as your needs grow.</p></div>
        <div className="chips" style={{ marginTop: 22 }}><span>Start free</span><span>Flexible plans</span><span>Built for developers</span></div>
      </div>
      <section className="rv" style={{ borderTop: 0 }}><div className="w">
        <p className="sm" style={{ marginBottom: 20 }}>Personal, Studio &amp; Enterprise</p>
        <div className="plans">
          {plans.map((p) => (
            <div key={p} className="plan"><h3>{p}</h3><p className="mono sm">[Plan price and description from the live pricing catalog]</p><a className="btn" href="https://whosedev.com/pricing">View plan</a></div>
          ))}
        </div>
        <p className="sm" style={{ marginTop: 28 }}>Supported payment methods</p>
        <div className="chips" style={{ marginTop: 10 }}>{pay.map((p) => <span key={p}>{p}</span>)}</div>
      </div></section>
      <section className="rv"><div className="w bk"><div className="bk-head"><h2>Frequently Asked Questions</h2></div>
        <div className="bk-body">{faq.map((q) => <details key={q}><summary>{q}</summary><p>[Existing answer from the live site goes here]</p></details>)}</div></div></section>
      <Newsletter />
    </>
  );
}

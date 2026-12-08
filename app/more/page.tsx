import type { Metadata } from 'next';
import { Blocks, PageHero } from '../../components/Blocks';
import CtaBand from '../../components/CtaBand';
import Newsletter from '../../components/Newsletter';
import { more, moreFaq, moreHero } from '../../lib/more';

export const metadata: Metadata = { title: 'WhoseDev | Learn More - WhoseDev Privacy-First AI Code Editor' };

export default function More() {
  const half = more.length;
  return (
    <>
      <PageHero {...moreHero} />
      <Blocks blocks={more} />
      <section className="rv"><div className="w bk"><div className="bk-head"><h2>Frequently Asked Questions</h2></div>
        <div className="bk-body">{moreFaq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
      <section className="rv"><div className="w bk"><div className="bk-head"><p className="sm">The Bigger Picture</p><h2>AI Should Work for the Developer, Not the Other Way Around</h2></div>
        <div className="bk-body bk-prose" data-n={half}>
          <p>The most important thing about an AI development environment is not how impressive its demo looks.</p>
          <p>It is whether developers can trust the environment enough to make it part of their daily work.</p>
          <p>Trust comes from understanding what the system can access, where processing happens, which services receive information, what the developer can control, and what happens when the AI begins taking actions instead of simply answering questions.</p>
          <p>WhoseDev is built around that philosophy.</p>
          <p className="bk-strong">Build with the best AI available.<br />Run locally when you need to.<br />Choose your model.<br />Control your context.<br />Keep your development environment yours.</p>
          <p>That is the direction we believe AI-assisted engineering should move toward.</p>
        </div></div></section>
      <CtaBand title="Build With AI. Keep Control." text="Experience an AI-assisted development environment designed around local processing, model flexibility, privacy-aware context handling, and developer-controlled agentic workflows." a={['Get Started', '/signin']} b={['Report a bug', 'https://github.com/anotiai/whosedev-issue-tracker/issues/new/choose']} />
      <Newsletter />
    </>
  );
}
